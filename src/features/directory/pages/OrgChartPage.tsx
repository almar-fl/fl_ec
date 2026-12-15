import { useMemo, useState } from "react";
import { Building2, Mail, MapPin, Network, Phone, Search, Users, X } from "lucide-react";
import { PageContainer } from "@/components";
import { ECTabs } from "@/components/ec";

const DEPARTMENTS = [
    {
        id: "executive",
        name: "Executive",
        color: "#059669",
        head: "Margaret Chen",
        employees: [
            { id: 1, name: "Margaret Chen", title: "Chief Executive Officer", email: "m.chen@employeeconnect.com", phone: "+1 (555) 100-1001", location: "HQ – Floor 12", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face" },
            { id: 2, name: "David Park", title: "Chief Technology Officer", email: "d.park@employeeconnect.com", phone: "+1 (555) 100-2001", location: "HQ – Floor 12", photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face" },
            { id: 3, name: "Rachel Nguyen", title: "Chief People Officer", email: "r.nguyen@employeeconnect.com", phone: "+1 (555) 100-3001", location: "HQ – Floor 11", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face" },
        ],
    },
    {
        id: "engineering",
        name: "Engineering",
        color: "#06B6D4",
        head: "Sarah Kim",
        employees: [
            { id: 10, name: "Sarah Kim", title: "VP of Engineering", email: "s.kim@employeeconnect.com", phone: "+1 (555) 200-1001", location: "HQ – Floor 9", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face" },
            { id: 11, name: "James Torres", title: "Senior Engineer", email: "j.torres@employeeconnect.com", phone: "+1 (555) 200-1011", location: "HQ – Floor 9", photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face" },
            { id: 12, name: "Priya Nair", title: "Senior Engineer", email: "p.nair@employeeconnect.com", phone: "+1 (555) 200-1012", location: "Remote", photo: "https://images.unsplash.com/photo-1598550880863-4e8aa3d0edb4?w=200&h=200&fit=crop&crop=face" },
            { id: 13, name: "Leo Martinez", title: "Full Stack Developer", email: "l.martinez@employeeconnect.com", phone: "+1 (555) 200-1013", location: "HQ – Floor 9", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" },
            { id: 14, name: "Yuna Park", title: "QA Engineer", email: "y.park@employeeconnect.com", phone: "+1 (555) 200-1014", location: "Remote", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face" },
        ],
    },
    {
        id: "product",
        name: "Product",
        color: "#8B5CF6",
        head: "Marcus Webb",
        employees: [
            { id: 20, name: "Marcus Webb", title: "VP of Product", email: "m.webb@employeeconnect.com", phone: "+1 (555) 200-2001", location: "HQ – Floor 10", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face" },
            { id: 21, name: "Aisha Patel", title: "Product Manager", email: "a.patel@employeeconnect.com", phone: "+1 (555) 200-2011", location: "HQ – Floor 10", photo: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=200&h=200&fit=crop&crop=face" },
            { id: 22, name: "Ryan Cole", title: "UX Designer", email: "r.cole@employeeconnect.com", phone: "+1 (555) 200-2012", location: "HQ – Floor 10", photo: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&h=200&fit=crop&crop=face" },
        ],
    },
    {
        id: "hr",
        name: "Human Resources",
        color: "#10B981",
        head: "Tom Ellis",
        employees: [
            { id: 30, name: "Tom Ellis", title: "HR Manager", email: "t.ellis@employeeconnect.com", phone: "+1 (555) 300-1001", location: "HQ – Floor 8", photo: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&h=200&fit=crop&crop=face" },
            { id: 31, name: "Lily Chan", title: "HR Coordinator", email: "l.chan@employeeconnect.com", phone: "+1 (555) 300-1011", location: "HQ – Floor 8", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face" },
            { id: 32, name: "Emma Wilson", title: "HR Business Partner", email: "e.wilson@employeeconnect.com", phone: "+1 (555) 300-1012", location: "New York Office", photo: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=200&fit=crop&crop=face" },
        ],
    },
    {
        id: "finance",
        name: "Finance",
        color: "#F97316",
        head: "Nina Okafor",
        employees: [
            { id: 40, name: "Nina Okafor", title: "Finance Manager", email: "n.okafor@employeeconnect.com", phone: "+1 (555) 400-1001", location: "HQ – Floor 11", photo: "https://images.unsplash.com/photo-1593104547489-5cfb3839a3b5?w=200&h=200&fit=crop&crop=face" },
            { id: 41, name: "Robert Kim", title: "Financial Analyst", email: "r.kim@employeeconnect.com", phone: "+1 (555) 400-1011", location: "Chicago Office", photo: "https://images.unsplash.com/photo-1705645930353-0e335311ef20?w=200&h=200&fit=crop&crop=face" },
        ],
    },
    {
        id: "marketing",
        name: "Marketing",
        color: "#EC4899",
        head: "Jordan Lee",
        employees: [
            { id: 50, name: "Jordan Lee", title: "Marketing Manager", email: "j.lee@employeeconnect.com", phone: "+1 (555) 500-1001", location: "HQ – Floor 7", photo: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&h=200&fit=crop&crop=face" },
            { id: 51, name: "Keiko Tanaka", title: "Content Strategist", email: "k.tanaka@employeeconnect.com", phone: "+1 (555) 500-1011", location: "Remote", photo: "https://images.unsplash.com/photo-1545912453-2b4c30e26f46?w=200&h=200&fit=crop&crop=face" },
            { id: 52, name: "Sarah Johnson", title: "Marketing Manager", email: "sarah.j@employeeconnect.com", phone: "+1 (555) 500-1012", location: "New York Office", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face" },
        ],
    },
];

export default function OrgChartPage() {
    const [view, setView] = useState("directory");
    const [search, setSearch] = useState("");
    const [selectedDept, setSelectedDept] = useState("all");
    const [selectedPerson, setSelectedPerson] = useState(null);

    const allPeople = useMemo(
        () =>
            DEPARTMENTS.flatMap((dept) =>
                dept.employees.map((emp) => ({ ...emp, deptName: dept.name, deptId: dept.id, deptColor: dept.color }))
            ),
        []
    );

    const filteredPeople = useMemo(() => {
        const q = search.trim().toLowerCase();
        return allPeople.filter((p) => {
            const matchesDept = selectedDept === "all" || p.deptId === selectedDept;
            const matchesQuery =
                !q ||
                p.name.toLowerCase().includes(q) ||
                p.title.toLowerCase().includes(q) ||
                p.deptName.toLowerCase().includes(q) ||
                p.location.toLowerCase().includes(q);
            return matchesDept && matchesQuery;
        });
    }, [allPeople, search, selectedDept]);

    return (
        <PageContainer>
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                    <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white"
                        style={{ background: "linear-gradient(135deg, #6366F1, #4F46E5)" }}
                    >
                        <Network size={24} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight text-slate-900">
                            Org Chart & Directory
                        </h1>
                        <p className="mt-0.5 text-sm text-gray-500">
                            Explore departments, reporting lines, and team contacts
                        </p>
                    </div>
                </div>

                <ECTabs
                    value={view}
                    onChange={setView}
                    items={[
                        { value: "directory", label: "Directory", icon: <Users size={14} />, count: allPeople.length },
                        { value: "org", label: "Org Chart", icon: <Network size={14} /> },
                    ]}
                />
            </div>

            {/* Search & Department Filter */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                    <Search
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name, role, department, or location..."
                        className="w-full rounded-2xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15"
                    />
                </div>
                <div className="flex flex-wrap gap-1.5">
                    <button
                        type="button"
                        onClick={() => setSelectedDept("all")}
                        className={`rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                            selectedDept === "all"
                                ? "bg-emerald-600 text-white"
                                : "bg-white text-gray-600 hover:bg-gray-100"
                        }`}
                    >
                        All ({allPeople.length})
                    </button>
                    {DEPARTMENTS.map((dept) => (
                        <button
                            key={dept.id}
                            type="button"
                            onClick={() => setSelectedDept(dept.id)}
                            className={`rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                                selectedDept === dept.id
                                    ? "text-white"
                                    : "bg-white text-gray-600 hover:bg-gray-100"
                            }`}
                            style={selectedDept === dept.id ? { background: dept.color } : undefined}
                        >
                            {dept.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            {view === "directory" ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredPeople.map((person) => (
                        <button
                            key={person.id}
                            type="button"
                            onClick={() => setSelectedPerson(person)}
                            className="card-grow flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 text-left shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
                        >
                            <img
                                src={person.photo}
                                alt={person.name}
                                className="h-14 w-14 shrink-0 rounded-2xl object-cover"
                            />
                            <div className="min-w-0 flex-1">
                                <div className="truncate font-bold text-gray-900">{person.name}</div>
                                <div className="truncate text-xs text-gray-500">{person.title}</div>
                                <div className="mt-1.5 flex items-center gap-2">
                                    <span
                                        className="rounded-full px-2 py-0.5 text-[0.68rem] font-semibold"
                                        style={{ background: `${person.deptColor}18`, color: person.deptColor }}
                                    >
                                        {person.deptName}
                                    </span>
                                    <span className="truncate text-[0.68rem] text-gray-400">{person.location}</span>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            ) : (
                <div className="space-y-6">
                    {DEPARTMENTS.filter((d) => selectedDept === "all" || d.id === selectedDept).map((dept) => (
                        <div
                            key={dept.id}
                            className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
                        >
                            <div
                                className="flex items-center justify-between px-6 py-4"
                                style={{ background: `${dept.color}12`, borderBottom: `1px solid ${dept.color}25` }}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="h-3 w-3 rounded-full" style={{ background: dept.color }} />
                                    <h2 className="font-extrabold text-slate-900">{dept.name}</h2>
                                </div>
                                <span className="text-xs font-semibold text-gray-500">
                                    Lead: {dept.head} · {dept.employees.length} members
                                </span>
                            </div>
                            <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
                                {dept.employees.map((emp) => (
                                    <button
                                        key={emp.id}
                                        type="button"
                                        onClick={() =>
                                            setSelectedPerson({
                                                ...emp,
                                                deptName: dept.name,
                                                deptColor: dept.color,
                                            })
                                        }
                                        className="clickable-slide flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50/70 p-3 text-left hover:bg-white hover:shadow-sm"
                                    >
                                        <img
                                            src={emp.photo}
                                            alt={emp.name}
                                            className="h-11 w-11 shrink-0 rounded-xl object-cover"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <div className="truncate text-sm font-bold text-gray-900">{emp.name}</div>
                                            <div className="truncate text-xs text-gray-500">{emp.title}</div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Employee Detail Modal */}
            {selectedPerson && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
                    onClick={() => setSelectedPerson(null)}
                >
                    <div
                        className="modal-pop relative w-full max-w-sm overflow-hidden rounded-3xl bg-white p-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedPerson(null)}
                            aria-label="Close"
                            className="absolute right-4 top-4 rounded-xl bg-gray-100 p-1.5 text-gray-500 hover:bg-gray-200"
                        >
                            <X size={14} />
                        </button>
                        <div className="flex flex-col items-center text-center">
                            <img
                                src={selectedPerson.photo}
                                alt={selectedPerson.name}
                                className="h-20 w-20 rounded-2xl object-cover shadow-md"
                            />
                            <h3 className="mt-3 text-lg font-extrabold text-gray-900">{selectedPerson.name}</h3>
                            <p className="text-sm text-gray-500">{selectedPerson.title}</p>
                            <span
                                className="mt-2 rounded-full px-3 py-0.5 text-xs font-semibold"
                                style={{
                                    background: `${selectedPerson.deptColor}18`,
                                    color: selectedPerson.deptColor,
                                }}
                            >
                                {selectedPerson.deptName}
                            </span>
                        </div>
                        <div className="mt-5 space-y-2.5 border-t border-gray-100 pt-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2.5">
                                <Mail size={14} className="text-gray-400" />
                                <span className="truncate">{selectedPerson.email}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Phone size={14} className="text-gray-400" />
                                <span>{selectedPerson.phone}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <MapPin size={14} className="text-gray-400" />
                                <span>{selectedPerson.location}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Building2 size={14} className="text-gray-400" />
                                <span>{selectedPerson.deptName}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </PageContainer>
    );
}
