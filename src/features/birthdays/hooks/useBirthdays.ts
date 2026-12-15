/**
 * useBirthdays.js
 * ---------------------------------------------------------------
 * PURPOSE: Gives the Birthdays page its data, reshaped for the page.
 * Data comes from services/birthdays.service.js (JSON now, API later).
 *
 * RETURNS
 *   month           : current month name, e.g. "October"
 *   totalCelebrants : everyone in the data
 *   companies       : [{ id, name, count }]  (for the summary chips)
 *   sections        : [{ id, companyId, title, count, celebrants }]
 *   celebrant       : { id, name, location, photoUrl }
 *                     (id is unique across companies; photoUrl may be null)
 *
 * TO CHANGE X, EDIT Y
 *  - Group names ("Head Office", "Site") -> GROUP_TITLES below
 *  - Label shown on head-office cards    -> HEAD_OFFICE_LABEL below
 * ---------------------------------------------------------------
 */
import { useMemo } from "react";
import { getBirthdays } from "@/features/birthdays/services/birthdays.service";

// ===== Labels =====
const HEAD_OFFICE_LABEL = "Head Office";
const GROUP_TITLES = {
    "head-office": "Head Office",
    site: "Site",
};

export function useBirthdays() {
    return useMemo(() => {
        const month = new Date().toLocaleString("en-US", { month: "long" });
        const companies = [];
        const sections = [];

        getBirthdays().forEach((company) => {
            // Group this company's people by location type (head-office, site...).
            const groups = {};

            company.locations.forEach((location) => {
                const label = location.type === "head-office" ? HEAD_OFFICE_LABEL : location.name;
                groups[location.type] ??= [];

                location.people.forEach((person) => {
                    groups[location.type].push({
                        id: `${company.id}-${person.id}`, // person ids repeat across companies
                        name: person.name,
                        location: label,
                        photoUrl: person.photoUrl,
                    });
                });
            });

            let companyCount = 0;
            (Object.entries(groups) as [string, any[]][]).forEach(([type, celebrants]) => {
                if (celebrants.length === 0) return;
                companyCount += celebrants.length;
                sections.push({
                    id: `${company.id}-${type}`,
                    companyId: company.id,
                    title: `${company.name} · ${GROUP_TITLES[type] ?? type}`,
                    count: celebrants.length,
                    celebrants,
                });
            });

            companies.push({ id: company.id, name: company.name, count: companyCount });
        });

        return {
            month,
            companies,
            sections,
            totalCelebrants: companies.reduce((sum, c) => sum + c.count, 0),
        };
    }, []);
}