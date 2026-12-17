/**
 * leadersService.ts
 * ----------------------------------------------------------------------------
 * Live API integration for Employee Connect API:
 *   - /api/ourleaders
 *
 * Maps OurLeaderDto into the UI shape expected by OrgChart / LeadersPage,
 * and exposes full CRUD helpers.
 * ----------------------------------------------------------------------------
 */

import localLeadersMetadata from "@/data/leaders.data.json";
import { apiClient, ApiError } from "@/services/apiClient";
import {
    OurLeaderDto,
    UpsertOurLeaderRequest,
    isSoftDeletedStatus,
} from "@/services/apiTypes";

export interface LeaderItem {
    id: string;
    apiId: number;
    employeeId: number;
    name: string;
    title: string;
    department: string;
    tier: string;
    reportsTo: string | null;
    emoji: string;
    photo: string | null;
    statusId: number;
    statusName: string | null;
    createdBy: number;
    createdByName: string | null;
    createdDate: string;
    modifiedBy: number | null;
    modifiedByName: string | null;
    modifiedDate: string | null;
}

const normalizeName = (name: string) =>
    name.trim().toLowerCase().replace(/\s+/g, " ");

const metadataByName = new Map(
    localLeadersMetadata.map((entry) => [normalizeName(entry.name), entry]),
);

function toLeader(dto: OurLeaderDto): LeaderItem {
    const name = dto.employeeName?.trim() || `Employee #${dto.employeeId}`;
    const meta = metadataByName.get(normalizeName(name));

    return {
        id: String(dto.id),
        apiId: dto.id,
        employeeId: dto.employeeId,
        name,
        title: meta?.title ?? "",
        department: meta?.department ?? "Executive",
        tier: meta?.tier ?? "c-suite",
        reportsTo: null,
        emoji: meta?.emoji ?? "✦",
        photo: meta?.photo ?? null,
        statusId: dto.statusId,
        statusName: dto.statusName,
        createdBy: dto.createdBy,
        createdByName: dto.createdByName,
        createdDate: dto.createdDate,
        modifiedBy: dto.modifiedBy,
        modifiedByName: dto.modifiedByName,
        modifiedDate: dto.modifiedDate,
    };
}

export async function fetchLeaders(signal?: AbortSignal): Promise<LeaderItem[]> {
    const items = await apiClient.get<OurLeaderDto[]>("/api/ourleaders", signal);
    return (items ?? [])
        .filter((item) => !isSoftDeletedStatus(item.statusName))
        .map(toLeader);
}

export async function fetchLeaderById(
    id: number,
    signal?: AbortSignal,
): Promise<LeaderItem | null> {
    try {
        const dto = await apiClient.get<OurLeaderDto>(`/api/ourleaders/${id}`, signal);
        if (!dto || isSoftDeletedStatus(dto.statusName)) {
            return null;
        }
        return toLeader(dto);
    } catch (err) {
        if (err instanceof ApiError && err.status === 404) {
            return null;
        }
        throw err;
    }
}

export async function createLeader(
    payload: UpsertOurLeaderRequest,
): Promise<OurLeaderDto> {
    return apiClient.post<OurLeaderDto>("/api/ourleaders", payload);
}

export async function updateLeader(
    id: number,
    payload: UpsertOurLeaderRequest,
): Promise<void> {
    return apiClient.put<void>(`/api/ourleaders/${id}`, payload);
}

export async function softDeleteLeader(id: number): Promise<void> {
    return apiClient.patch<void>(`/api/ourleaders/${id}`);
}
