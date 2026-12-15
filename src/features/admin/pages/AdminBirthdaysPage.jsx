import { useState } from "react";
import { Cake, Plus, Trash2 } from "lucide-react";
import { ECAvatar, ECButton, ECCard, ECInput, ECSelect, ECTag } from "@/components/ec";

const ENTITIES = [
    { value: "FLDI · Head Office", label: "FLDI · Head Office" },
    { value: "FLDI · Site", label: "FLDI · Site" },
    { value: "Alexcy Corporation", label: "Alexcy Corporation" },
    { value: "LFTI", label: "LFTI" },
    { value: "FLMSI", label: "FLMSI" },
    { value: "FLMSC", label: "FLMSC" },
];

const INITIAL_BIRTHDAYS = [
    { id: 1, name: "Cruz, Jerome S.", date: "Dec 15", entity: "FLDI · Head Office", role: "Operations" },
    { id: 2, name: "Castro, Leonora L.", date: "Dec 18", entity: "Alexcy Corporation", role: "Finance" },
    { id: 3, name: "Abadesa, Arnell L. Jr.", date: "Dec 21", entity: "FLDI · Site", role: "Site Supervisor" },
    { id: 4, name: "Galo, Ana Liza G.", date: "Dec 27", entity: "LFTI", role: "HR Specialist" },
];

export default function AdminBirthdaysPage() {
    const [celebrants, setCelebrants] = useState(INITIAL_BIRTHDAYS);
    const [form, setForm] = useState({ name: "", date: "", entity: "FLDI · Head Office", role: "" });

    const handleAdd = (e) => {
        e.preventDefault();
        if (!form.name.trim()) return;
        setCelebrants((prev) => [{ ...form, id: Date.now() }, ...prev]);
        setForm({ name: "", date: "", entity: "FLDI · Head Office", role: "" });
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900">Birthdays Manager</h1>
                <p className="mt-1 text-sm text-slate-500">Manage monthly birthday celebrants by company entity.</p>
            </div>

            <ECCard>
                <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-slate-900">
                    <Cake size={18} className="text-pink-500" />
                    Add Celebrant
                </h2>
                <form onSubmit={handleAdd} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <ECInput label="Employee Name" placeholder="Last, First M." value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <ECInput label="Birthday" placeholder="e.g. Dec 25" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                    <ECSelect label="Company / Entity" options={ENTITIES} value={form.entity} onChange={(e) => setForm({ ...form, entity: e.target.value })} />
                    <ECInput label="Department / Role" placeholder="e.g. Marketing" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
                    <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
                        <ECButton type="submit" icon={<Plus size={16} />}>
                            Add Celebrant
                        </ECButton>
                    </div>
                </form>
            </ECCard>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {celebrants.map((c) => {
                    const initials = c.name
                        .replace(/,/g, "")
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase();
                    return (
                        <ECCard key={c.id} padding="sm" className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                                <ECAvatar initials={initials} color="#EC4899" />
                                <div className="min-w-0">
                                    <div className="truncate font-bold text-slate-900">{c.name}</div>
                                    <div className="text-xs text-slate-500">
                                        🎂 {c.date} · {c.role}
                                    </div>
                                    <div className="mt-1">
                                        <ECTag label={c.entity} color="#EC4899" />
                                    </div>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setCelebrants((prev) => prev.filter((x) => x.id !== c.id))}
                                aria-label="Remove celebrant"
                                className="rounded-xl bg-red-50 p-2 text-red-500 hover:bg-red-100"
                            >
                                <Trash2 size={14} />
                            </button>
                        </ECCard>
                    );
                })}
            </div>
        </div>
    );
}
