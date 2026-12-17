/**
 * announcementsService.ts
 * ----------------------------------------------------------------------------
 * Live API integration for Employee Connect API:
 *   - /api/announcements
 *   - /api/announcementcontents
 *
 * Maps API DTOs into the UI shape consumed by HomePage, AnnouncementsPage,
 * and AnnouncementDetailPage, while also exposing full CRUD operations.
 * ----------------------------------------------------------------------------
 */

import { apiClient, ApiError } from "@/services/apiClient";
import {
    AnnouncementContentDto,
    AnnouncementDto,
    UpsertAnnouncementContentRequest,
    UpsertAnnouncementRequest,
    isSoftDeletedStatus,
} from "@/services/apiTypes";

// ===== Optional fallback lookup for bundled local announcement assets =====
const imageModules = import.meta.glob(
    "@/assets/features/announcements/**/*.{png,jpg,jpeg,webp,avif}",
    { eager: true, import: "default" },
);
const FOLDER_MARKER = "/assets/features/announcements/";
const imageByName: Record<string, string> = Object.fromEntries(
    Object.entries(imageModules).map(([path, url]) => [
        path.split(FOLDER_MARKER)[1],
        url as string,
    ]),
);

function resolveImageUrl(value: string | null | undefined): string | null {
    if (!value) return null;
    const trimmed = value.trim();
    if (!trimmed) return null;
    if (/^(https?:\/\/|data:|blob:|\/)/i.test(trimmed)) {
        return trimmed;
    }
    return imageByName[trimmed] ?? trimmed;
}

// ===== Client-side read tracking (localStorage) =====
const READ_STORAGE_KEY = "ec-read-announcements";

function getReadIds(): Set<string> {
    try {
        const raw = localStorage.getItem(READ_STORAGE_KEY);
        if (!raw) return new Set();
        const parsed = JSON.parse(raw);
        return new Set(Array.isArray(parsed) ? parsed.map(String) : []);
    } catch {
        return new Set();
    }
}

export function markAnnouncementAsRead(id: string | number): void {
    try {
        const ids = getReadIds();
        ids.add(String(id));
        localStorage.setItem(READ_STORAGE_KEY, JSON.stringify([...ids]));
    } catch {
        /* ignore storage failures */
    }
}

// ===== DTO -> UI mappers =====
export interface AnnouncementContentBlock {
    type: "paragraph" | "image";
    text?: string;
    imageUrl?: string;
    caption?: string | null;
}

export interface AnnouncementItem {
    id: number;
    template: "standard";
    title: string;
    body: string;
    imageUrl: string | null;
    heroUrl: string | null;
    isRead: boolean;
    publishedAt: string;
    categories: string[];
    department: string | null;
    content: AnnouncementContentBlock[];
    // Raw API metadata
    statusId: number;
    statusName: string | null;
    createdBy: number;
    createdByName: string | null;
    createdDate: string;
    modifiedBy: number | null;
    modifiedByName: string | null;
    modifiedDate: string | null;
    mainBannerUrl: string | null;
    thumbnailUrl: string | null;
    details: string | null;
    publishedDate: string | null;
    rawContents: AnnouncementContentDto[];
}

function mapContentsToBlocks(
    contents: AnnouncementContentDto[] | null | undefined,
    fallbackDetails: string | null,
): AnnouncementContentBlock[] {
    const activeBlocks = (contents ?? [])
        .filter((c) => !isSoftDeletedStatus(c.statusName))
        .sort((a, b) => a.order - b.order);

    const blocks: AnnouncementContentBlock[] = [];

    for (const block of activeBlocks) {
        const kind = (block.type ?? "").trim().toLowerCase();
        if (kind === "image") {
            const imageUrl = resolveImageUrl(block.imageURL ?? block.imageUrl);
            if (imageUrl) {
                blocks.push({
                    type: "image",
                    imageUrl,
                    caption: block.content?.trim() || null,
                });
            }
        } else if (kind === "text") {
            const text = block.content?.trim();
            if (text) {
                blocks.push({ type: "paragraph", text });
            }
        }
    }

    if (blocks.length === 0 && fallbackDetails?.trim()) {
        blocks.push({ type: "paragraph", text: fallbackDetails.trim() });
    }

    return blocks;
}

function toAnnouncement(dto: AnnouncementDto, readIds: Set<string>): AnnouncementItem {
    const thumbnailUrl = resolveImageUrl(dto.thumbnailUrl);
    const mainBannerUrl = resolveImageUrl(dto.mainBannerUrl);
    const publishedAt = dto.publishedDate ?? dto.createdDate;

    return {
        id: dto.id,
        template: "standard",
        title: dto.title,
        body: dto.details ?? "",
        imageUrl: thumbnailUrl ?? mainBannerUrl,
        heroUrl: mainBannerUrl ?? thumbnailUrl,
        isRead: readIds.has(String(dto.id)),
        publishedAt,
        categories: [],
        department: dto.createdByName ?? null,
        content: mapContentsToBlocks(dto.contents, dto.details),
        statusId: dto.statusId,
        statusName: dto.statusName,
        createdBy: dto.createdBy,
        createdByName: dto.createdByName,
        createdDate: dto.createdDate,
        modifiedBy: dto.modifiedBy,
        modifiedByName: dto.modifiedByName,
        modifiedDate: dto.modifiedDate,
        mainBannerUrl: dto.mainBannerUrl,
        thumbnailUrl: dto.thumbnailUrl,
        details: dto.details,
        publishedDate: dto.publishedDate,
        rawContents: dto.contents ?? [],
    };
}

// ===== Public API: Announcements =====
export async function fetchAnnouncements(signal?: AbortSignal): Promise<AnnouncementItem[]> {
    const items = await apiClient.get<AnnouncementDto[]>("/api/announcements", signal);
    const readIds = getReadIds();

    return (items ?? [])
        .filter((item) => !isSoftDeletedStatus(item.statusName))
        .sort((a, b) => {
            const dateA = a.publishedDate ?? a.createdDate ?? "";
            const dateB = b.publishedDate ?? b.createdDate ?? "";
            return dateB.localeCompare(dateA);
        })
        .map((dto) => toAnnouncement(dto, readIds));
}

/** Returns one announcement with nested content blocks, or null when not found. */
export async function fetchAnnouncementById(
    id: string | number,
    signal?: AbortSignal,
): Promise<AnnouncementItem | null> {
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
        return null;
    }

    try {
        const dto = await apiClient.get<AnnouncementDto>(
            `/api/announcements/${numericId}`,
            signal,
        );
        if (!dto || isSoftDeletedStatus(dto.statusName)) {
            return null;
        }
        return toAnnouncement(dto, getReadIds());
    } catch (err) {
        if (err instanceof ApiError && err.status === 404) {
            return null;
        }
        throw err;
    }
}

/**
 * Latest announcements for the Home page (newest first, limited).
 */
export async function fetchLatestAnnouncements(
    limit = 3,
    signal?: AbortSignal,
): Promise<AnnouncementItem[]> {
    const all = await fetchAnnouncements(signal);
    return all.slice(0, limit);
}

export async function createAnnouncement(
    payload: UpsertAnnouncementRequest,
): Promise<AnnouncementDto> {
    return apiClient.post<AnnouncementDto>("/api/announcements", payload);
}

export async function updateAnnouncement(
    id: number,
    payload: UpsertAnnouncementRequest,
): Promise<void> {
    return apiClient.put<void>(`/api/announcements/${id}`, payload);
}

export async function softDeleteAnnouncement(id: number): Promise<void> {
    return apiClient.patch<void>(`/api/announcements/${id}`);
}

// ===== Public API: Announcement Contents =====
export async function fetchAnnouncementContents(
    announcementId: number,
    signal?: AbortSignal,
): Promise<AnnouncementContentDto[]> {
    const items = await apiClient.get<AnnouncementContentDto[]>(
        `/api/announcementcontents/by-announcement/${announcementId}`,
        signal,
    );
    return (items ?? [])
        .filter((item) => !isSoftDeletedStatus(item.statusName))
        .sort((a, b) => a.order - b.order);
}

export async function createAnnouncementContent(
    payload: UpsertAnnouncementContentRequest,
): Promise<AnnouncementContentDto> {
    return apiClient.post<AnnouncementContentDto>("/api/announcementcontents", payload);
}

export async function updateAnnouncementContent(
    id: number,
    payload: UpsertAnnouncementContentRequest,
): Promise<void> {
    return apiClient.put<void>(`/api/announcementcontents/${id}`, payload);
}

export async function softDeleteAnnouncementContent(id: number): Promise<void> {
    return apiClient.patch<void>(`/api/announcementcontents/${id}`);
}
