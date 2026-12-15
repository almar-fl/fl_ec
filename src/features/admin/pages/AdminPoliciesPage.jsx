import { useState } from "react";
import { Plus, ScrollText, Trash2 } from "lucide-react";
import { ECButton, ECCard, ECInput, ECSelect, ECStatusBadge, ECTag } from "@/components/ec";

const CATEGORIES = [
    { value: "HR", label: "HR" },
    { value: "IT", label: "IT" },
    { value: "Legal", label: "Legal" },
    { value: "Finance", label: "Finance" },
];

const INITIAL_POLICIES = [
    { id: 1, title: "Work From Home Policy", category: "HR", version: "v2.4", updated: "May 2026", status: "published" },
    { id: 2, title: "Code of Conduct", category: "Legal", version: "v3.0", updated: "Jan 2026", status: "published" },
    { id: 3, title: "Data Privacy & Security", category: "IT", version: "v1.8", updated: "Apr 2026", status: "published" },
    { id: 4, title: "Expense Reimbursement Policy", category: "Finance", version: "v2.1", updated: "Mar 2026", status: "published" },
    { id: 5, title: "Workplace Health & Safety", category: "HR", version: "v1.5", updated: "Feb 2026", status: "draft" },
];

export default function AdminPoliciesPage() {
    const [policies, setPolicies] = useState(INITIAL_POLICIES);
    const [form, setForm] = useState({ title: "", category: "HR", version: "v1.0" });

    const handleAdd = (e) => {
        e.preventDefault();
        if (!form.title.trim()) return;
        setPolicies((prev) => [
            { ...form, id: Date.now(), updated: "Dec 2026", status: "published" },
            ...prev,
        ]);
        setForm({ title: "", category: "HR", version: "v1.0" });
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900">Policies Manager</h1>
                <p className="mt-1 text-sm text-slate-500">Upload and version company HR, IT, Legal, and Finance policies.</p>
            </div>

            <ECCard>
                <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-slate-900">
                    <ScrollText size={18} className="text-violet-600" />
                    Add Policy
                </h2>
                <form onSubmit={handleAdd} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <ECInput label="Policy Title" placeholder="e.g. Travel Allowance Policy" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                    <ECSelect label="Category" options={CATEGORIES} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
                    <ECInput label="Version" value={form.version} onChange={(e) => setForm({ ...form, version: e.target.value })} />
                    <div className="sm:col-span-3 flex justify-end">
                        <ECButton type="submit" icon={<Plus size={16} />}>
                            Publish Policy
                        </ECButton>
                    </div>
                </form>
            </ECCard>

            <div className="space-y-2.5">
                {policies.map((p) => (
                    <ECCard key={p.id} padding="sm" className="flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0">
                            <div className="font-bold text-slate-900">{p.title}</div>
                            <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                                <ECTag label={p.category} color="#8B5CF6" />
                                <span>{p.version}</span>
                                <span>· Updated {p.updated}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <ECStatusBadge status={p.status} />
                            <button
                                type="button"
                                onClick={() => setPolicies((prev) => prev.filter((x) => x.id !== p.id))}
                                aria-label="Delete policy"
                                className="rounded-xl bg-red-50 p-2 text-red-500 hover:bg-red-100"
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    </ECCard>
                ))}
            </div>
        </div>
    );
}
