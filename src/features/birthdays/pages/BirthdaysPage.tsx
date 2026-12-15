import { useState } from "react";
import { Cake } from "lucide-react";
import { PageHeader } from "@/components";
import { useBirthdays } from "@/features/birthdays/hooks/useBirthdays";
import CompanySection from "@/features/birthdays/components/CompanySection";

const DEFAULT_OPEN_IDS: string[] = []; // all collapsed

export default function BirthdaysPage() {
    const { month, companies, sections, totalCelebrants } = useBirthdays();
    const [openIds, setOpenIds] = useState<string[]>(DEFAULT_OPEN_IDS);

    const toggleSection = (id: string) =>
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
        </div>
    );
}
