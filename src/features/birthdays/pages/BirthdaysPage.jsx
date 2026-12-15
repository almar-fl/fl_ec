/**
 * BirthdaysPage.jsx
 * ---------------------------------------------------------------
 * PURPOSE: "Birthdays" page. Renders inside MainLayout's <Outlet />,
 * so no sidebar / background / footer here.
 *
 * STRUCTURE
 *  Header -> company chips -> tabs -> tab content
 *  Tab "Celebrants"  : one collapsible section per company + group
 *                      (e.g. "FLDI · Head Office", "FLDI · Site")
 *  Tab "Pool Party"  : under-development placeholder
 *
 * TO CHANGE X, EDIT Y
 *  - Which sections start open -> DEFAULT_OPEN_IDS (e.g. ["fldi-head-office"])
 *  - Max content width         -> max-w-[1210px] below
 *  - Data                      -> src/data/birthdays.data.json via hooks/useBirthdays.js
 *  - Tabs                      -> BIRTHDAY_TABS below
 * ---------------------------------------------------------------
 */
import { useState } from "react";
import { Cake } from "lucide-react";
import { PageHeader } from "@/components";
import Tabs from "@/components/layout/Tabs";
import { useBirthdays } from "@/features/birthdays/hooks/useBirthdays";
import CompanySection from "@/features/birthdays/components/CompanySection";
import PoolPartyPlaceholder from "@/features/birthdays/components/PoolPartyPlaceholder";

const DEFAULT_OPEN_IDS = []; // all collapsed

// Tabs of this page. To add a tab, add an entry here and a branch in the JSX below.
const BIRTHDAY_TABS = [
    { id: "celebrants", label: "Celebrants", icon: "🎉" },
    { id: "pool-party", label: "Pool Party", icon: "🏊" },
];

export default function BirthdaysPage() {
    const { month, companies, sections, totalCelebrants } = useBirthdays();
    const [activeTab, setActiveTab] = useState("celebrants");
    const [openIds, setOpenIds] = useState(DEFAULT_OPEN_IDS);

    const toggleSection = (id) =>
        setOpenIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );

    return (
        <div className="mx-auto flex w-full max-w-[1210px] flex-col gap-6">
            <PageHeader
                title={`${month} Celebrants`}
                emoji="🎂"
                subtitle={`${totalCelebrants} birthdays across ${companies.length} companies`}
                icon={Cake}
                color={["#f43f5e", "#ec4899"]}
            />

            <Tabs
                tabs={BIRTHDAY_TABS}
                value={activeTab}
                onChange={setActiveTab}
                ariaLabel="Birthdays sections"
            />

            {/* key={activeTab} remounts this wrapper on every tab change,
                which replays the "tab-pop" animation. */}
            <div key={activeTab} className="tab-pop">
                {activeTab === "celebrants" ? (
                    <div className="flex flex-col gap-4">
                        {sections.map((section) => (
                            <CompanySection
                                key={section.id}
                                section={section}
                                isOpen={openIds.includes(section.id)}
                                onToggle={() => toggleSection(section.id)}
                            />
                        ))}
                    </div>
                ) : (
                    <PoolPartyPlaceholder />
                )}
            </div>
        </div>
    );
}