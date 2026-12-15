/*
 * CareersPage.jsx
 * ------------------------------------------------------------------
 * The Careers page. Renders inside MainLayout's <Outlet />, so it has
 * no sidebar / background / footer of its own.
 *
 * Layout, top to bottom:
 *   PageHeader -> HiringBanner -> CareersFilters -> job lists -> JobModal
 *
 * The title block is the shared <PageHeader> (src/components/layout).
 * This file decides how it looks here (HEADER below).
 *
 * Job lists:
 *   - no filter active  -> "Featured Openings" + "More Openings"
 *   - a filter active   -> one "All Openings" list
 *   - nothing matches   -> shared <EmptyState> (src/components/feedback)
 *
 * The list wrapper has key={resultKey}: every filter change remounts it,
 * which replays the domino animation of the cards.
 *
 * To change the header icon / color / animation -> edit HEADER below.
 * To change the header subtitle                 -> edit the `subtitle` prop.
 * To change the empty-state text / colors       -> edit EMPTY_STATE below.
 * To use real data later: replace JOBS with the result of a service in
 * features/careers/services/ (same shape).
 * ------------------------------------------------------------------
 */

import { Briefcase, Star } from "lucide-react";
import { EmptyState } from "@/components";
import PageHeader from "@/components/layout/PageHeader";
import HiringBanner from "../components/HiringBanner";
import CareersFilters from "../components/CareersFilters";
import JobSection from "../components/JobSection";
import JobModal from "../components/JobModal";
import { CAREERS_ACCENT } from "../config/careers.config";
import { JOBS } from "../data/careers.data";
import { useCareersFilters } from "../hooks/useCareersFilters";
import { useJobModal } from "../hooks/useJobModal";
import { pluralize } from "../utils/careers.utils";

/* ---------- Settings ---------- */
const FEATURED_STAR_COLOR = "rgb(245, 158, 11)";
const NEUTRAL_ICON_COLOR = "rgb(100, 116, 139)";

/* How the page header looks (passed to PageHeader) */
const HEADER = {
    icon: Briefcase,
    color: CAREERS_ACCENT.hex, // the Careers blue (6-digit hex)
    animation: "float-loop", // goes up and down; "tilt-loop" or "" are other options
    boxSize: 70, // px
    iconSize: 28, // px
};

/* Empty state shown when no job matches the filters */
const EMPTY_STATE = {
    icon: "search",
    title: "No positions match your filters",
    titleColor: "#94a3b8",
    buttonLabel: "Clear all filters",
    buttonColor: CAREERS_ACCENT.hex,
};

export default function CareersPage() {
    const filters = useCareersFilters(JOBS);
    const modal = useJobModal();

    const isEmpty = filters.filteredJobs.length === 0;

    return (
        <div
            className="mx-auto flex w-full flex-col gap-6"
            style={{ maxWidth: "var(--content-max-width)" }}
        >
            <PageHeader
                title="Careers"
                subtitle={`${pluralize(JOBS.length, "open position")} · Find your next opportunity`}
                icon={HEADER.icon}
                color={HEADER.color}
                animation={HEADER.animation}
                boxSize={HEADER.boxSize}
                iconSize={HEADER.iconSize}
            />
            <HiringBanner />

            <CareersFilters
                search={filters.search}
                onSearchChange={filters.setSearch}
                department={filters.department}
                onDepartmentChange={filters.setDepartment}
                type={filters.type}
                onTypeChange={filters.setType}
                level={filters.level}
                onLevelChange={filters.setLevel}
                resultCount={filters.filteredJobs.length}
            />

            {/* key = replay the domino animation whenever a filter changes */}
            <div key={filters.resultKey} className="flex flex-col gap-8">
                {isEmpty ? (
                    <EmptyState
                        icon={EMPTY_STATE.icon}
                        title={EMPTY_STATE.title}
                        titleColor={EMPTY_STATE.titleColor}
                        action={{
                            label: EMPTY_STATE.buttonLabel,
                            onClick: filters.clearAll,
                            color: EMPTY_STATE.buttonColor,
                        }}
                    />
                ) : filters.isFiltering ? (
                    <JobSection
                        icon={Briefcase}
                        iconColor={NEUTRAL_ICON_COLOR}
                        title="All Openings"
                        jobs={filters.filteredJobs}
                        onSelect={modal.open}
                    />
                ) : (
                    <>
                        <JobSection
                            icon={Star}
                            iconColor={FEATURED_STAR_COLOR}
                            title="Featured Openings"
                            jobs={filters.featuredJobs}
                            onSelect={modal.open}
                        />
                        <JobSection
                            icon={Briefcase}
                            iconColor={NEUTRAL_ICON_COLOR}
                            title="More Openings"
                            jobs={filters.moreJobs}
                            onSelect={modal.open}
                        />
                    </>
                )}
            </div>

            <JobModal job={modal.job} isClosing={modal.isClosing} onClose={modal.close} />
        </div>
    );
}