import { useState } from "react";
import { Calendar, Plus, Trash2 } from "lucide-react";
import { useData } from "@/contexts/DataContext";
import { ECButton, ECCard, ECInput, ECSelect, ECTag, ECTextarea } from "@/components/ec";

const TAG_OPTIONS = [
    { value: "Company", label: "Company" },
    { value: "Social", label: "Social" },
    { value: "Wellness", label: "Wellness" },
    { value: "Team", label: "Team" },
];

export default function AdminEventsPage() {
    const { events, addEvent, deleteEvent } = useData();
    const [form, setForm] = useState({
        title: "",
        date: "",
        time: "",
        location: "",
        tag: "Company",
        emoji: "📅",
        description: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.title.trim()) return;
        addEvent({ ...form, color: "#059669" });
        setForm({ title: "", date: "", time: "", location: "", tag: "Company", emoji: "📅", description: "" });
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900">Events Manager</h1>
                <p className="mt-1 text-sm text-slate-500">Create and manage company-wide events.</p>
            </div>

            <ECCard>
                <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-slate-900">
                    <Calendar size={18} className="text-emerald-600" />
                    Add Event
                </h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <ECInput
                        label="Event Title"
                        placeholder="e.g. Q3 Town Hall"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                    />
                    <ECSelect
                        label="Category"
                        options={TAG_OPTIONS}
                        value={form.tag}
                        onChange={(e) => setForm({ ...form, tag: e.target.value })}
                    />
                    <ECInput
                        label="Date"
                        placeholder="e.g. Jul 15"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                    />
                    <ECInput
                        label="Time"
                        placeholder="e.g. 2:00 PM"
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                    />
                    <ECInput
                        label="Location"
                        placeholder="e.g. Main Auditorium"
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                    />
                    <ECInput
                        label="Emoji"
                        value={form.emoji}
                        onChange={(e) => setForm({ ...form, emoji: e.target.value })}
                    />
                    <div className="sm:col-span-2">
                        <ECTextarea
                            label="Description"
                            placeholder="Event details..."
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                        />
                    </div>
                    <div className="sm:col-span-2 flex justify-end">
                        <ECButton type="submit" icon={<Plus size={16} />}>
                            Publish Event
                        </ECButton>
                    </div>
                </form>
            </ECCard>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {events.map((ev) => (
                    <ECCard key={ev.id} padding="sm" className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <div className="flex items-center gap-2">
                                <span className="text-xl">{ev.emoji}</span>
                                <span className="font-bold text-slate-900">{ev.title}</span>
                            </div>
                            <div className="mt-1 text-xs text-slate-500">
                                {ev.date} · {ev.time} · {ev.location}
                            </div>
                            <p className="mt-2 text-xs text-slate-600">{ev.description}</p>
                            <div className="mt-2">
                                <ECTag label={ev.tag} color={ev.color || "#059669"} />
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => deleteEvent(ev.id)}
                            aria-label="Delete event"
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
