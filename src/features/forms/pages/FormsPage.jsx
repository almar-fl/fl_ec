/**
 * FormsPage.jsx
 * ----------------------------------------------------------------------------
 * HR Services > Forms (/hr-services/forms).
 * Renders inside MainLayout's <Outlet />, so no sidebar / background / footer.
 *
 * Layout: header -> stat cards (per department, they also FILTER) -> search
 *         -> department chips -> 2-column grid of form cards (1 column on
 *         phones) -> empty state when nothing matches.
 *
 * FILTERING: the stat cards and the chips share the same `category` state.
 * Click a stat card to filter by it (border in its color); click it again
 * to go back to "All". The search box and the category filter work together.
 *
 * COLORS: stat number, selected border, active chip and form cards all use
 * the department color from departments.data.js (via FORM_CATEGORIES).
 * The "All" chip and the header icon use ACCENT below.
 *
 * SHARED PARTS (also used by the Policies page)
 *   - DepartmentStatCard  -> components/DepartmentStatCard.jsx
 *   - useDepartmentFilter -> hooks/useDepartmentFilter.js
 *   - EmptyState          -> components/feedback/EmptyState.jsx
 *
 * TO CHANGE X, EDIT Y
 *   - The forms and which departments show (and their order)
 *                                    -> features/hr-services/data/forms.data.js
 *   - A department's color           -> features/hr-services/data/departments.data.js
 *   - Search / filter logic          -> features/hr-services/hooks/useDepartmentFilter.js
 *   - "All" chip / header color      -> ACCENT below
 *   - What happens on download       -> handleDownload below
 *   - What "Clear all filters" does  -> clearFilters below
 * ----------------------------------------------------------------------------
 */

import { FileText } from "lucide-react";
import EmptyState from "@/components/feedback/EmptyState";
import FilterChips from "@/components/forms/FilterChips";
import SearchInput from "@/components/forms/SearchInput";
import DepartmentStatCard from "@/components/layout/DepartmentStatCard";
import PageHeader from "@/components/layout/PageHeader";
import FormCard from "@/features/forms/components/FormCard";
import { FORMS, FORM_CATEGORIES } from "@/features/forms/data/forms.data";
import useDepartmentFilter, { ALL } from "@/hooks/useDepartmentFilter";

// Color of the header icon and of the "All" chip
const ACCENT = "#06b6d4";

// Chips: "All" first, then one per department, each with ITS OWN color
const CHIP_OPTIONS = [
    { id: ALL, label: "All" },
    ...FORM_CATEGORIES.map(({ id, label, color }) => ({ id, label, color })),
];

export default function FormsPage() {
    const { query, setQuery, category, setCategory, filtered, counts } =
        useDepartmentFilter(FORMS)

    // Stat card click: filter by that department; click again to clear
    const handleStatClick = (id) => setCategory((current) => (current === id ? ALL : id));

    // TODO (API step): open form.fileUrl / start the real download here
    const handleDownload = (form) => {
        if (form.fileUrl) window.open(form.fileUrl, "_blank", "noopener");
        else console.info(`Download not wired yet: ${form.title}`);
    };

    return (
        <div className="mx-auto w-full max-w-(--content-max-width)">
            {/* ===== Header ===== */}
            <PageHeader
                title="Forms"
                subtitle={`${FORMS.length} forms available · Click to download`}
                icon={FileText}
                color={[ACCENT, "#0891b2"]}
            />

            {/* ===== Stat cards (first 4 departments that have forms) ===== */}
            <section
                aria-label="Forms per department"
                className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
            >
                {FORM_CATEGORIES.filter(({ id }) => counts[id]).slice(0, 4).map(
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
                placeholder="Search forms..."
                className="mt-6"
            />

            {/* ===== Department chips (active chip uses the department color) ===== */}
            <FilterChips
                options={CHIP_OPTIONS}
                value={category}
                onChange={setCategory}
                activeColor={ACCENT}
                ariaLabel="Filter forms by department"
                className="mt-6"
            />

            {/* ===== Form cards =====
                key = filters: re-mounts the grid so the domino pop replays on change */}
            <section
                key={`${category}-${query}`}
                aria-label="Forms"
                className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
            >
                {filtered.map((form, index) => (
                    <FormCard
                        key={form.id}
                        form={form}
                        index={index}
                        onDownload={handleDownload}
                    />
                ))}
            </section>

            {/* ===== Empty state ===== */}
            {filtered.length === 0 && (
                <EmptyState
                    icon="folder"
                    title="No forms found"
                    action={{
                        label: "Clear all filters",
                        onClick: () => {
                            setQuery("");
                            setCategory(ALL);
                        },
                    }}
                />
            )}
        </div>
    );
}