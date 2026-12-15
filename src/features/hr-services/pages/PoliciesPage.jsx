/**
 * PoliciesPage.jsx
 * ----------------------------------------------------------------------------
 * HR Services > Policies (/hr-services/policies).
 * Renders inside MainLayout's <Outlet />, so no sidebar / background / footer.
 *
 * Layout: header -> stat cards (per department, they also FILTER) -> search
 *         -> department chips -> list of expandable policy cards.
 *
 * FILTERING: stat cards and chips share the same `category` state. Click a
 * stat card to filter (border in its color); click it again to clear.
 *
 * TO CHANGE X, EDIT Y
 *   - The policies and departments -> features/hr-services/data/policies.data.js
 *   - Department colors            -> features/hr-services/data/departments.data.js
 *   - Search / filter logic        -> features/hr-services/hooks/useDepartmentFilter.js
 *   - Page width                   -> MAX_WIDTH below
 *   - "All" chip / header color    -> ACCENT below
 *   - What "Learn more" does       -> handleLearnMore below
 * ----------------------------------------------------------------------------
 */

import { Shield } from "lucide-react";
import EmptyState from "@/components/feedback/EmptyState";
import FilterChips from "@/components/forms/FilterChips";
import SearchInput from "@/components/forms/SearchInput";
import DepartmentStatCard from "@/components/layout/DepartmentStatCard";
import PolicyCard from "@/features/hr-services/components/PolicyCard";
import { POLICIES, POLICY_CATEGORIES } from "@/features/hr-services/data/policies.data";
import useDepartmentFilter, { ALL } from "@/hooks/useDepartmentFilter";
import PageHeader from "@/components/layout/PageHeader";

// Color of the header icon and of the "All" chip
const ACCENT = "#06b6d4";

// Chips: "All" first, then one per department, each with ITS OWN color
const CHIP_OPTIONS = [
    { id: ALL, label: "All" },
    ...POLICY_CATEGORIES.map(({ id, label, color }) => ({ id, label, color })),
];

export default function PoliciesPage() {
    const { query, setQuery, category, setCategory, filtered, counts } =
        useDepartmentFilter(POLICIES);

    // Stat card click: filter by that department; click again to clear
    const handleStatClick = (id) => setCategory((current) => (current === id ? ALL : id));

    const clearFilters = () => {
        setQuery("");
        setCategory(ALL);
    };

    // TODO (API step): open policy.fileUrl / the policy detail page here
    const handleLearnMore = (policy) => {
        if (policy.fileUrl) window.open(policy.fileUrl, "_blank", "noopener");
        else console.info(`Learn more not wired yet: ${policy.title}`);
    };

    return (
        <div className="mx-auto w-full max-w-(--content-max-width)">
            {/* ===== Header ===== */}
            <PageHeader
                title="Policies"
                subtitle={`${POLICIES.length} company policies · Always up to date`}
                icon={Shield}
                color={[ACCENT, "#0891b2"]}
            />

            {/* ===== Stat cards (first 4 departments that have policies) ===== */}
            <section
                aria-label="Policies per department"
                className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
            >
                {POLICY_CATEGORIES.filter(({ id }) => counts[id]).slice(0, 4).map(
                    ({ id, label, color }) => (
                        <DepartmentStatCard
                            key={id}
                            value={counts[id]}
                            label={label}
                            color={color}
                            selected={category === id}
                            onClick={() => handleStatClick(id)}
                        />
                    )
                )}
            </section>

            {/* ===== Search ===== */}
            <SearchInput
                value={query}
                onChange={setQuery}
                placeholder="Search policies..."
                className="mt-6"
            />

            {/* ===== Department chips ===== */}
            <FilterChips
                options={CHIP_OPTIONS}
                value={category}
                onChange={setCategory}
                activeColor={ACCENT}
                ariaLabel="Filter policies by department"
                className="mt-6"
            />

            {/* ===== Policy cards =====
                key = filters: re-mounts the list so the domino pop replays on change */}
            <section
                key={`${category}-${query}`}
                aria-label="Policies"
                className="mt-6 flex flex-col gap-4"
            >
                {filtered.map((policy, index) => (
                    <PolicyCard
                        key={policy.id}
                        policy={policy}
                        index={index}
                        onLearnMore={handleLearnMore}
                    />
                ))}
            </section>

            {/* ===== Empty state ===== */}
            {filtered.length === 0 && (
                <EmptyState
                    icon="folder"
                    title="No policies found"
                    action={{ label: "Clear all filters", onClick: clearFilters }}
                />
            )}
        </div>
    );
}