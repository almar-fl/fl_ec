import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import male1 from "@/assets/features/birthdays/male-1.webp";
import male2 from "@/assets/features/birthdays/male-2.webp";
import male3 from "@/assets/features/birthdays/male-3.webp";
import male4 from "@/assets/features/birthdays/male-4.webp";
import male5 from "@/assets/features/birthdays/male-5.webp";
import female1 from "@/assets/features/birthdays/female-1.webp";
import female2 from "@/assets/features/birthdays/female-2.webp";
import female3 from "@/assets/features/birthdays/female-3.webp";
import female4 from "@/assets/features/birthdays/female-4.webp";
import female5 from "@/assets/features/birthdays/female-5.webp";

const MALE_AVATARS = [male1, male2, male3, male4, male5];
const FEMALE_AVATARS = [female1, female2, female3, female4, female5];

interface EmployeeRow {
    id: number;
    fullName: string;
    nickname: string;
    company: "Alexcy" | "FLDI" | "LFTI";
    department: string;
    level: string;
    gender: "Male" | "Female";
}

interface DepartmentGroup {
    id: string;
    title: string;
    description: string;
    employees: EmployeeRow[];
}

type RawEmployee = [string, string, "Alexcy" | "FLDI" | "LFTI", string, string, "Male" | "Female"];

let nextId = 1;
const toEmployees = (rows: RawEmployee[]): EmployeeRow[] =>
    rows.map(([fullName, nickname, company, department, level, gender]) => ({
        id: nextId++,
        fullName,
        nickname,
        company,
        department,
        level,
        gender,
    }));

const DEPARTMENT_GROUPS: DepartmentGroup[] = [
    {
        id: "memorial-operations",
        title: "Memorial Operations & Grounds",
        description: "Park operations, interment services, and landscape care.",
        employees: toEmployees([
            ["Villanueva, Armando C.", "Mando", "FLDI", "Park Operations - Interment Services", "06 Senior Manager", "Male"],
            ["Dela Pena, Rogelio M.", "Roger", "FLDI", "Park Operations - Interment Services", "04 Supervisor", "Male"],
            ["Salazar, Jocelyn R.", "Joy", "FLDI", "Park Operations - Chapel & Viewing", "05 Manager", "Female"],
            ["Mercado, Nestor T.", "Nes", "LFTI", "Grounds & Landscaping", "05 Manager", "Male"],
            ["Aquino, Leandro B.", "Lean", "LFTI", "Grounds & Landscaping - Nursery", "03 Senior Associate", "Male"],
            ["Bautista, Rosario E.", "Rose", "LFTI", "Farm Technology - Soil & Turf", "04 Supervisor", "Female"],
            ["Padilla, Emmanuel J.", "Manny", "FLDI", "Maintenance & Facilities", "03 Senior Associate", "Male"],
            ["Soriano, Teresita L.", "Tess", "FLDI", "Park Operations - Records & Plot Mapping", "02 Associate", "Female"],
        ]),
    },
    {
        id: "sales-marketing",
        title: "Sales & Marketing",
        description: "Pre-need sales, branch marketing, and community engagement.",
        employees: toEmployees([
            ["Reyes, Cristina A.", "Tina", "FLDI", "Sales - Pre-Need Planning", "06 Senior Manager", "Female"],
            ["Gonzales, Dennis P.", "Den", "FLDI", "Sales - Pre-Need Planning", "05 Manager", "Male"],
            ["Navarro, Marisol D.", "Mars", "FLDI", "Sales - Biñan Branch", "04 Supervisor", "Female"],
            ["Castillo, Jericho S.", "Jek", "FLDI", "Sales - Kidapawan Branch", "04 Supervisor", "Male"],
            ["Ramos, Pamela G.", "Pam", "FLDI", "Marketing - Digital & Brand", "05 Manager", "Female"],
            ["Tolentino, Kevin O.", "Kev", "FLDI", "Marketing - Events & Activations", "03 Senior Associate", "Male"],
            ["Agustin, Bianca F.", "Bea", "FLDI", "Marketing - Content & Design", "02 Associate", "Female"],
            ["Domingo, Ariel N.", "Ariel", "FLDI", "Sales - San Jacinto Branch", "04 Supervisor", "Male"],
            ["Valdez, Lorna H.", "Lorie", "FLDI", "Sales Support - Contracts", "02 Associate", "Female"],
            ["Cabrera, Joseph V.", "Joe", "Alexcy", "Business Development", "05 Manager", "Male"],
            ["Fernandez, Angelica M.", "Gel", "FLDI", "Sales - Agency Development", "03 Senior Associate", "Female"],
        ]),
    },
    {
        id: "corporate-services",
        title: "Technology & Corporate Services",
        description: "Information technology, finance, people, and legal support.",
        employees: toEmployees([
            ["Laxamana, Ryan V.", "Ryan", "FLDI", "Information Technology - Solutions Delivery", "05 Manager", "Male"],
            ["Pascual, Michelle K.", "Mich", "Alexcy", "Information Technology - Infrastructure", "04 Supervisor", "Female"],
            ["De Guzman, Paolo R.", "Pao", "FLDI", "Information Technology - Solutions Delivery", "03 Senior Associate", "Male"],
            ["Macaraeg, Sheena T.", "Shee", "Alexcy", "Human Resources - Talent & Culture", "05 Manager", "Female"],
            ["Lim, Gerald C.", "Jerry", "Alexcy", "Finance - Accounting", "06 Senior Manager", "Male"],
            ["Ocampo, Danica W.", "Dani", "FLDI", "Finance - Collections", "03 Senior Associate", "Female"],
            ["Santiago, Raymond E.", "Ray", "Alexcy", "Legal & Compliance", "05 Manager", "Male"],
        ]),
    },
    {
        id: "family-services",
        title: "Customer Care & Family Services",
        description: "Client relations, after-sales support, and bereavement assistance.",
        employees: toEmployees([
            ["Manalang, Evelyn S.", "Eve", "FLDI", "Customer Care - Client Relations", "05 Manager", "Female"],
            ["Basco, Harold D.", "Hal", "FLDI", "Customer Care - After-Sales Support", "04 Supervisor", "Male"],
            ["Cruzat, Mylene P.", "Mye", "FLDI", "Family Services - Bereavement Assistance", "04 Supervisor", "Female"],
            ["Estrada, Gilbert L.", "Gil", "FLDI", "Customer Care - Hotline", "02 Associate", "Male"],
            ["Magno, Cherry Ann B.", "Cherry", "FLDI", "Family Services - Memorial Concierge", "03 Senior Associate", "Female"],
            ["Torralba, Vincent A.", "Vince", "FLDI", "Customer Care - Hotline", "02 Associate", "Male"],
        ]),
    },
];

const COMPANIES = ["All", "Alexcy", "FLDI", "LFTI"] as const;

const COMPANY_STYLES: Record<string, { bg: string; color: string }> = {
    FLDI: { bg: "#ECFDF5", color: "#059669" },
    Alexcy: { bg: "#EEF2FF", color: "#4F46E5" },
    LFTI: { bg: "#FFFBEB", color: "#D97706" },
};

function getAvatar(emp: EmployeeRow) {
    const pool = emp.gender === "Female" ? FEMALE_AVATARS : MALE_AVATARS;
    return pool[emp.id % pool.length];
}

export default function EmployeeListSection() {
    const [search, setSearch] = useState("");
    const [companyFilter, setCompanyFilter] = useState<(typeof COMPANIES)[number]>("All");

    const filteredGroups = useMemo(() => {
        const q = search.trim().toLowerCase();
        return DEPARTMENT_GROUPS.map((group) => ({
            ...group,
            employees: group.employees.filter((emp) => {
                const matchesCompany = companyFilter === "All" || emp.company === companyFilter;
                const matchesQuery =
                    !q ||
                    emp.fullName.toLowerCase().includes(q) ||
                    emp.nickname.toLowerCase().includes(q) ||
                    emp.department.toLowerCase().includes(q) ||
                    emp.level.toLowerCase().includes(q) ||
                    emp.company.toLowerCase().includes(q);
                return matchesCompany && matchesQuery;
            }),
        })).filter((group) => group.employees.length > 0);
    }, [search, companyFilter]);

    return (
        <section className="space-y-6 pt-4">
            {/* Header + Search + Company Filters */}
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900">Employee List</h2>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative min-w-[240px] flex-1 sm:w-72 sm:flex-none">
                        <Search
                            size={15}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search name, department, level..."
                            className="w-full rounded-2xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 shadow-xs outline-none transition-all placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15"
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                        {COMPANIES.map((company) => {
                            const active = companyFilter === company;
                            return (
                                <button
                                    key={company}
                                    type="button"
                                    onClick={() => setCompanyFilter(company)}
                                    className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                                        active
                                            ? "bg-emerald-600 text-white shadow-sm"
                                            : "bg-white text-slate-600 shadow-xs hover:bg-gray-50"
                                    }`}
                                >
                                    {company}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Department Tables */}
            {filteredGroups.length === 0 ? (
                <div className="rounded-3xl bg-white p-10 text-center text-sm text-gray-400 shadow-sm">
                    No employees match your search.
                </div>
            ) : (
                <div className="space-y-6">
                    {filteredGroups.map((group) => (
                        <div key={group.id} className="space-y-3">
                            <div className="flex flex-wrap items-end justify-between gap-2">
                                <div>
                                    <h3 className="text-lg font-extrabold text-slate-900">{group.title}</h3>
                                    <p className="text-xs text-slate-500">{group.description}</p>
                                </div>
                                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                                    {group.employees.length}{" "}
                                    {group.employees.length === 1 ? "employee" : "employees"}
                                </span>
                            </div>

                            <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[680px] border-collapse text-left">
                                        <thead>
                                            <tr className="border-b border-gray-100 text-[0.7rem] font-bold uppercase tracking-wider text-gray-400">
                                                <th className="py-3.5 pl-6 pr-3">Photo</th>
                                                <th className="px-3 py-3.5">Full Name</th>
                                                <th className="px-3 py-3.5">Nickname</th>
                                                <th className="px-3 py-3.5">Company</th>
                                                <th className="px-3 py-3.5">Department / Section</th>
                                                <th className="py-3.5 pl-3 pr-6">Level</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50 text-sm">
                                            {group.employees.map((emp) => {
                                                const badge = COMPANY_STYLES[emp.company] ?? COMPANY_STYLES.FLDI;
                                                return (
                                                    <tr
                                                        key={emp.id}
                                                        className="transition-colors hover:bg-emerald-50/30"
                                                    >
                                                        <td className="py-3.5 pl-6 pr-3">
                                                            <img
                                                                src={getAvatar(emp)}
                                                                alt={emp.fullName}
                                                                className="h-11 w-11 rounded-2xl object-cover shadow-xs"
                                                            />
                                                        </td>
                                                        <td className="px-3 py-3.5 font-bold text-slate-900">
                                                            {emp.fullName}
                                                        </td>
                                                        <td className="px-3 py-3.5 text-slate-600">{emp.nickname}</td>
                                                        <td className="px-3 py-3.5">
                                                            <span
                                                                className="inline-block rounded-lg px-2.5 py-1 text-xs font-bold"
                                                                style={{
                                                                    background: badge.bg,
                                                                    color: badge.color,
                                                                }}
                                                            >
                                                                {emp.company}
                                                            </span>
                                                        </td>
                                                        <td className="px-3 py-3.5 text-slate-600">{emp.department}</td>
                                                        <td className="py-3.5 pl-3 pr-6 font-bold text-slate-800">
                                                            {emp.level}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
