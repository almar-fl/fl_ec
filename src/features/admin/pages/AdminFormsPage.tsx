import { useState } from "react";
import { FileText, Plus, Trash2 } from "lucide-react";
import { ECButton, ECCard, ECInput, ECSelect, ECTag } from "@/components/ec";

const DEPARTMENTS = [
    { value: "HR", label: "HR" },
    { value: "Finance", label: "Finance" },
    { value: "IT", label: "IT" },
    { value: "Legal", label: "Legal" },
];

const INITIAL_FORMS = [
    { id: 1, title: "Leave Application Form", department: "HR", format: "PDF · 240 KB" },
    { id: 2, title: "Expense Reimbursement Form", department: "Finance", format: "XLSX · 180 KB" },
    { id: 3, title: "IT Equipment Request", department: "IT", format: "DOCX · 120 KB" },
    { id: 4, title: "NDA — Non-Disclosure Agreement", department: "Legal", format: "PDF · 310 KB" },
    { id: 5, title: "Performance Review Form", department: "HR", format: "PDF · 290 KB" },
];

export default function AdminFormsPage() {
    const [forms, setForms] = useState(INITIAL_FORMS);
    const [form, setForm] = useState({ title: "", department: "HR", format: "PDF" });

    const handleAdd = (e) => {
        e.preventDefault();
        if (!form.title.trim()) return;
        setForms((prev) => [{ ...form, id: Date.now() }, ...prev]);
        setForm({ title: "", department: "HR", format: "PDF" });
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900">Forms Manager</h1>
                <p className="mt-1 text-sm text-slate-500">Manage downloadable employee forms and request templates.</p>
            </div>

            <ECCard>
                <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-slate-900">
                    <FileText size={18} className="text-orange-500" />
                    Add Form Template
                </h2>
                <form onSubmit={handleAdd} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <ECInput label="Form Title" placeholder="e.g. Overtime Request Form" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                    <ECSelect label="Department" options={DEPARTMENTS} value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
                    <ECInput label="File Format" placeholder="e.g. PDF · 150 KB" value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value })} />
                    <div className="sm:col-span-3 flex justify-end">
                        <ECButton type="submit" icon={<Plus size={16} />}>
                            Add Form
                        </ECButton>
                    </div>
                </form>
            </ECCard>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {forms.map((f) => (
                    <ECCard key={f.id} padding="sm" className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                            <div className="truncate font-bold text-slate-900">{f.title}</div>
                            <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                                <ECTag label={f.department} color="#F97316" />
                                <span>{f.format}</span>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setForms((prev) => prev.filter((x) => x.id !== f.id))}
                            aria-label="Delete form"
                            className="rounded-xl bg-red-50 p-2 text-red-500 hover:bg-red-100"
                        >
                            <Trash2 size={14} />
                        </button>
                    </ECCard>
                ))}
            </div>
        </div>
    );
}
