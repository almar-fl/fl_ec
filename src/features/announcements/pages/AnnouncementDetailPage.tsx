/**
 * AnnouncementDetailPage.jsx
 * ----------------------------------------------------------------------------
 * Route: /announcements/:id
 * Renders inside MainLayout's <Outlet /> (no sidebar/background/footer here).
 *
 * Loads the announcement, shows the "All announcements" link on top, the
 * template named in announcement.template, and a divider + "More
 * announcements" link at the bottom.
 *
 * To change the content width -> edit CONTENT_MAX_WIDTH (px).
 * ----------------------------------------------------------------------------
 */

import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import EmptyState from "@/components/feedback/EmptyState";
import { useAnnouncement } from "../hooks/useAnnouncement";
import AnnouncementTemplate from "../templates/AnnouncementTemplate";

const LIST_PATH = "/announcements";
const CONTENT_MAX_WIDTH = 780;

export default function AnnouncementDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { item, isLoading, error } = useAnnouncement(id);

    if (isLoading) return <p style={{ color: "#6b7280" }}>Loading announcement…</p>;

    if (error || !item) {
        return (
            <EmptyState
                icon="search"
                title="Announcement not found"
                titleColor="#94a3b8"
                action={{ label: "Back to announcements", onClick: () => navigate(LIST_PATH), color: "#f59e0b" }}
            />
        );
    }

    return (
        <div
            className="mx-auto flex w-full flex-col gap-8"
            style={{ maxWidth: CONTENT_MAX_WIDTH }}
        >
            {/* ===== Top back link ===== */}
            <Link
                to={LIST_PATH}
                className="inline-flex w-fit items-center gap-2 text-sm font-bold"
                style={{ color: "#374151" }}
            >
                <ArrowLeft size={14} aria-hidden="true" />
                All announcements
            </Link>

            <AnnouncementTemplate name={item.template} announcement={item} />

            {/* ===== Bottom: divider + back link ===== */}
            <div className="pt-6 pb-4" style={{ borderTop: "1px solid rgba(4, 120, 87, 0.15)" }}>
                <Link
                    to={LIST_PATH}
                    className="inline-flex items-center gap-2 text-sm font-bold"
                    style={{ color: "#059669" }}
                >
                    <ArrowLeft size={14} aria-hidden="true" />
                    More announcements
                </Link>
            </div>
        </div>
    );
}