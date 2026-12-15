import { useState } from "react";
import { Megaphone, Plus, Trash2 } from "lucide-react";
import { useData } from "@/contexts/DataContext";
import { ECButton, ECCard, ECInput, ECSelect, ECTag, ECTextarea } from "@/components/ec";

const CATEGORIES = [
    { value: "Company", label: "Company" },
    { value: "HR", label: "HR" },
    { value: "IT", label: "IT" },
    { value: "General", label: "General" },
];

const PRIORITIES = [
    { value: "high", label: "High Priority" },
    { value: "medium", label: "Medium Priority" },
    { value: "low", label: "Low Priority" },
];

export default function AdminAnnouncementsPage() {
    const { announcements, addAnnouncement, deleteAnnouncement } = useData();
    const [form, setForm] = useState({
        title: "",
        summary: "",
        author: "HR Team",
        category: "Company",
        priority: "medium",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.title.trim()) return;
        addAnnouncement({
            ...form,
            date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        });
        setForm({ title: "", summary: "", author: "HR Team", category: "Company", priority: "medium" });
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900">Announcements Manager</h1>
                <p className="mt-1 text-sm text-slate-500">Create and publish company announcements.</p>
            </div>

            <ECCard>
                <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-slate-900">
                    <Megaphone size={18} className="text-amber-500" />
                    New Announcement
                </h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                        <ECInput
                            label="Headline"
                            placeholder="e.g. Q3 Town Hall Announcement"
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                        />
                    </div>
                    <ECInput
                        label="Author"
                        value={form.author}
                        onChange={(e) => setForm({ ...form, author: e.target.value })}
                    />
                    <ECSelect
                        label="Category"
                        options={CATEGORIES}
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                    />
                    <ECSelect
                        label="Priority"
                        options={PRIORITIES}
                        value={form.priority}
                        onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    />
                    <div className="sm:col-span-3">
                        <ECTextarea
                            label="Summary"
                            placeholder="Write the announcement body..."
                            value={form.summary}
                            onChange={(e) => setForm({ ...form, summary: e.target.value })}
                        />
                    </div>
                    <div className="sm:col-span-3 flex justify-end">
                        <ECButton type="submit" icon={<Plus size={16} />}>
                            Publish Announcement
                        </ECButton>
                    </div>
                </form>
            </ECCard>

            <div className="space-y-3">
                {announcements.map((item) => (
                    <ECCard key={item.id} padding="sm" className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-bold text-slate-900">{item.title}</h3>
                                <ECTag label={item.category} color="#F59E0B" />
                            </div>
                            <p className="mt-1 text-sm text-slate-600">{item.summary}</p>
                            <div className="mt-2 text-xs text-slate-400">
                                By {item.author} · {item.date}
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => deleteAnnouncement(item.id)}
                            aria-label="Delete announcement"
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
