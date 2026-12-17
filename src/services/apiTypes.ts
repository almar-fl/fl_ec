/**
 * TypeScript mirrors of EmployeeConnect.Api.Dtos (employee-connect-api).
 * ASP.NET Core serializes properties in camelCase via System.Text.Json.
 */

export type AnnouncementContentType = "Image" | "Text";

export interface AnnouncementContentDto {
    id: number;
    announcementId: number;
    type: AnnouncementContentType | string;
    order: number;
    content: string | null;
    imageURL: string | null;
    imageUrl?: string | null;
    statusId: number;
    statusName: string | null;
    createdBy: number;
    createdByName: string | null;
    createdDate: string;
    modifiedBy: number | null;
    modifiedByName: string | null;
    modifiedDate: string | null;
}

export interface UpsertAnnouncementContentRequest {
    announcementId: number;
    type: AnnouncementContentType;
    order: number;
    content: string | null;
    imageURL: string | null;
    statusId: number;
}

export interface AnnouncementDto {
    id: number;
    title: string;
    mainBannerUrl: string | null;
    thumbnailUrl: string | null;
    details: string | null;
    publishedDate: string | null;
    statusId: number;
    statusName: string | null;
    createdBy: number;
    createdByName: string | null;
    createdDate: string;
    modifiedBy: number | null;
    modifiedByName: string | null;
    modifiedDate: string | null;
    contents?: AnnouncementContentDto[] | null;
}

export interface UpsertAnnouncementRequest {
    title: string;
    mainBannerUrl: string | null;
    thumbnailUrl: string | null;
    details: string | null;
    publishedDate: string | null;
    statusId: number;
}

export interface OurLeaderDto {
    id: number;
    employeeId: number;
    employeeName: string | null;
    statusId: number;
    statusName: string | null;
    createdBy: number;
    createdByName: string | null;
    createdDate: string;
    modifiedBy: number | null;
    modifiedByName: string | null;
    modifiedDate: string | null;
}

export interface UpsertOurLeaderRequest {
    employeeId: number;
    statusId: number;
}

/** True when a record's shared Status indicates soft-deletion ("DEL" / "Deleted"). */
export function isSoftDeletedStatus(statusName: string | null | undefined): boolean {
    if (!statusName) return false;
    const normalized = statusName.trim().toLowerCase();
    return normalized === "del" || normalized === "deleted";
}
