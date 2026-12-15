import { useState } from "react";
import { ArrowDown, ArrowUp, Image, Plus, Trash2 } from "lucide-react";
import { useData } from "@/contexts/DataContext";
import { ECButton, ECCard, ECInput, ECSwitch, ECTextarea } from "@/components/ec";

const GRADIENTS = [
    { label: "Forest Green", value: "#0c3328" },
    { label: "Emerald", value: "linear-gradient(135deg, #064e3b, #10b981)" },
    { label: "Teal", value: "linear-gradient(135deg, #0f766e, #2dd4bf)" },
    { label: "Indigo", value: "linear-gradient(135deg, #312e81, #6366f1)" },
];

export default function AdminHeroBannerPage() {
    const { heroSlides, addHeroSlide, updateHeroSlide, deleteHeroSlide, reorderHeroSlides } = useData();
    const [title, setTitle] = useState("");
    const [titleBold, setTitleBold] = useState("");
    const [body, setBody] = useState("");
    const [gradient, setGradient] = useState(GRADIENTS[0].value);

    const handleAdd = (e) => {
        e.preventDefault();
        if (!title.trim() && !titleBold.trim()) return;
        addHeroSlide({
            emoji: "",
            label: "",
            title: title.trim(),
            titleBold: titleBold.trim(),
            body: body.trim(),
            gradient,
            active: true,
            image: "",
        });
        setTitle("");
        setTitleBold("");
        setBody("");
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900">Hero Banner Manager</h1>
                <p className="mt-1 text-sm text-slate-500">
                    Add, reorder, toggle, or remove slides shown on the EmployeeConnect homepage carousel.
                </p>
            </div>

            <ECCard>
                <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-slate-900">
                    <Image size={18} className="text-emerald-600" />
                    Add New Slide
                </h2>
                <form onSubmit={handleAdd} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <ECInput
                        label="Headline Prefix"
                        placeholder="e.g. Welcome to"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <ECInput
                        label="Bold Highlight"
                        placeholder="e.g. Employee Connect."
                        value={titleBold}
                        onChange={(e) => setTitleBold(e.target.value)}
                    />
                    <div className="sm:col-span-2">
                        <ECTextarea
                            label="Subtitle / Description"
                            placeholder="Short message displayed under the headline"
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                        />
                    </div>
                    <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                            {GRADIENTS.map((g) => (
                                <button
                                    key={g.label}
                                    type="button"
                                    onClick={() => setGradient(g.value)}
                                    className={`rounded-xl px-3 py-1.5 text-xs font-bold text-white transition-transform ${
                                        gradient === g.value ? "ring-2 ring-emerald-500 ring-offset-2" : "opacity-80"
                                    }`}
                                    style={{ background: g.value }}
                                >
                                    {g.label}
                                </button>
                            ))}
                        </div>
                        <ECButton type="submit" icon={<Plus size={16} />}>
                            Add Slide
                        </ECButton>
                    </div>
                </form>
            </ECCard>

            <div className="space-y-4">
                {heroSlides.map((slide, idx) => (
                    <ECCard key={slide.id} padding="sm" className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <div
                            className="flex h-24 w-full shrink-0 flex-col justify-center rounded-2xl p-4 text-white sm:w-64"
                            style={{ background: slide.gradient || "#0c3328" }}
                        >
                            <div className="text-xs opacity-80">{slide.title}</div>
                            <div className="text-base font-extrabold">{slide.titleBold}</div>
                            <div className="mt-1 truncate text-[0.7rem] opacity-75">{slide.body}</div>
                        </div>

                        <div className="min-w-0 flex-1">
                            <div className="font-bold text-slate-900">
                                {slide.title} {slide.titleBold}
                            </div>
                            <div className="text-xs text-slate-500">{slide.body}</div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <ECSwitch
                                checked={slide.active}
                                onChange={(checked) => updateHeroSlide({ ...slide, active: checked })}
                                label={slide.active ? "Active" : "Hidden"}
                            />
                            <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => reorderHeroSlides(idx, idx - 1)}
                                className="rounded-xl bg-gray-100 p-2 text-gray-600 disabled:opacity-30"
                                aria-label="Move up"
                            >
                                <ArrowUp size={14} />
                            </button>
                            <button
                                type="button"
                                disabled={idx === heroSlides.length - 1}
                                onClick={() => reorderHeroSlides(idx, idx + 1)}
                                className="rounded-xl bg-gray-100 p-2 text-gray-600 disabled:opacity-30"
                                aria-label="Move down"
                            >
                                <ArrowDown size={14} />
                            </button>
                            <button
                                type="button"
                                onClick={() => deleteHeroSlide(slide.id)}
                                className="rounded-xl bg-red-50 p-2 text-red-500 hover:bg-red-100"
                                aria-label="Delete slide"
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
