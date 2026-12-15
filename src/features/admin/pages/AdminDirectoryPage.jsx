import { useState } from "react";
import { Plus, Search, Trash2, Users } from "lucide-react";
import { ECAvatar, ECButton, ECCard, ECInput, ECTag } from "@/components/ec";

const INITIAL_EMPLOYEES = [
    { id: 1, name: "Margaret Chen", title: "Chief Executive Officer", department: "Executive", email: "m.chen@employeeconnect.com", location: "HQ – Floor 12" },
    { id: 2, name: "David Park", title: "Chief Technology Officer", department: "Executive", email: "d.park@employeeconnect.com", location: "HQ – Floor 12" },
    { id: 3, name: "Sarah Kim", title: "VP of Engineering", department: "Engineering", email: "s.kim@employeeconnect.com", location: "HQ – Floor 9" },
    { id: 4, name: "Marcus Webb", title: "VP of Product", department: "Product", email: "m.webb@employeeconnect.com", location: "HQ – Floor 10" },
    { id: 5, name: "Tom Ellis", title: "HR Manager", department: "Human Resources", email: "t.ellis@employeeconnect.com", location: "HQ – Floor 8" },
    { id: 6, name: "Nina Okafor", title: "Finance Manager", department: "Finance", email: "n.okafor@employeeconnect.com", location: "HQ – Floor 11" },
];

export default function AdminDirectoryPage() {
    const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState({ name: "", title: "", department: "Engineering", email: "", location: "HQ" });

    const handleAdd = (e) => {
        e.preventDefault();
        if (!form.name.trim()) return;
        setEmployees((prev) => [{ ...form, id: Date.now() }, ...prev]);
        setForm({ name: "", title: "", department: "Engineering", email: "", location: "HQ" });
    };

    const visible = employees.filter(
        (emp) =>
            !search.trim() ||
            emp.name.toLowerCase().includes(search.toLowerCase()) ||
            emp.department.toLowerCase().includes(search.toLowerCase()) ||
            emp.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900">Employee Directory</h1>
                <p className="mt-1 text-sm text-slate-500">Add or remove employees in the company directory.</p>
            </div>

            <ECCard>
                <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-slate-900">
                    <Users size={18} className="text-cyan-600" />
                    Add Employee
                </h2>
                <form onSubmit={handleAdd} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <ECInput label="Full Name" placeholder="Jane Doe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <ECInput label="Job Title" placeholder="Software Engineer" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                    <ECInput label="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
                    <ECInput label="Email" placeholder="jane@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    <ECInput label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
                    <div className="flex items-end">
                        <ECButton type="submit" fullWidth icon={<Plus size={16} />}>
                            Add Employee
                        </ECButton>
                    </div>
                </form>
            </ECCard>

            <ECInput
                icon={<Search size={16} />}
                placeholder="Search employees..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="space-y-2.5">
                {visible.map((emp) => {
                    const initials = emp.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase();
                    return (
                        <ECCard key={emp.id} padding="sm" className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3 min-w-0">
                                <ECAvatar initials={initials} size="md" />
                                <div className="min-w-0">
                                    <div className="truncate font-bold text-slate-900">{emp.name}</div>
                                    <div className="truncate text-xs text-slate-500">
                                        {emp.title} · {emp.email} · {emp.location}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                                <ECTag label={emp.department} color="#06B6D4" />
                                <button
                                    type="button"
                                    onClick={() => setEmployees((prev) => prev.filter((x) => x.id !== emp.id))}
                                    aria-label="Remove employee"
                                    className="rounded-xl bg-red-50 p-2 text-red-500 hover:bg-red-100"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </ECCard>
                    );
                })}
            </div>
        </div>
    );
}
