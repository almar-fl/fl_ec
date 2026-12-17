/*
 * LeadersPage.tsx
 * ------------------------------------------------------------------
 * The Our Leaders page. Renders inside MainLayout's <Outlet />, so it
 * has no sidebar / background / footer of its own.
 *
 * Layout, top to bottom:
 *   PageHeader -> OrgChart -> EmployeeListSection
 *
 * DATA: Loaded from /api/ourleaders via useLeaders().
 * ------------------------------------------------------------------
 */

import { Crown } from "lucide-react";
import EmptyState from "@/components/feedback/EmptyState";
import PageHeader from "@/components/layout/PageHeader";
import OrgChart from "../components/OrgChart";
import EmployeeListSection from "../components/EmployeeListSection";
import { LEADERS_ACCENT } from "../config/leaders.config";
import { useLeaders } from "../hooks/useLeaders";
import { useLeadersTree } from "../hooks/useLeadersTree";
import { pluralize } from "../utils/leaders.utils";

/* ---------- Settings ---------- */

/* How the page header looks (passed to PageHeader) */
const HEADER = {
    icon: Crown,
    color: LEADERS_ACCENT.hex, // the Our Leaders orange (6-digit hex)
    animation: "float-loop", // goes up and down; "tilt-loop" or "" are other options
    boxSize: 70, // px
    iconSize: 28, // px
};

export default function LeadersPage() {
    const { leaders, isLoading, error } = useLeaders();
    const roots = useLeadersTree(leaders);

    const subtitle = isLoading
        ? "Loading leaders…"
        : `${pluralize(leaders.length, "leader")} shaping our company's future`;

    return (
        <div
            className="mx-auto flex w-full flex-col gap-6"
            style={{ maxWidth: "var(--content-max-width)" }}
        >
            <PageHeader
                title="Our Leaders"
                subtitle={subtitle}
                icon={HEADER.icon}
                color={HEADER.color}
                animation={HEADER.animation}
                boxSize={HEADER.boxSize}
                iconSize={HEADER.iconSize}
            />

            {isLoading && <p style={{ color: "#6b7280" }}>Loading leaders…</p>}
            {error && <p style={{ color: "#e11d48" }}>{error}</p>}

            {!isLoading && !error && roots.length === 0 && (
                <EmptyState
                    icon="search"
                    title="No leaders found"
                    titleColor="#94a3b8"
                />
            )}

            {!isLoading && !error && roots.length > 0 && <OrgChart roots={roots} />}

            <EmployeeListSection />
        </div>
    );
}
