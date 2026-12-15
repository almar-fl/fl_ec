import { Palette } from "lucide-react";
import { PageContainer } from "@/components";
import { ECCard, ECText, ecElevation, ecTypeScale } from "@/components/ec";

const BRAND_COLORS = [
    { name: "Brand 50", hex: "#ECFDF5", text: "#064E3B" },
    { name: "Brand 100", hex: "#D1FAE5", text: "#064E3B" },
    { name: "Brand 300", hex: "#6EE7B7", text: "#064E3B" },
    { name: "Brand 500", hex: "#10B981", text: "#FFFFFF" },
    { name: "Brand 600", hex: "#059669", text: "#FFFFFF" },
    { name: "Brand 700", hex: "#047857", text: "#FFFFFF" },
    { name: "Forest Dark", hex: "#0C3328", text: "#FFFFFF" },
    { name: "Admin Slate", hex: "#0F172A", text: "#FFFFFF" },
];

const SEMANTIC_COLORS = [
    { name: "Success", hex: "#10B981", desc: "Approved, live, active" },
    { name: "Warning", hex: "#F59E0B", desc: "Pending, announcements" },
    { name: "Danger", hex: "#EF4444", desc: "Rejected, destructive" },
    { name: "Info", hex: "#3B82F6", desc: "Calendar, HR notices" },
    { name: "Celebration", hex: "#EC4899", desc: "Birthdays, highlights" },
    { name: "Accent Indigo", hex: "#6366F1", desc: "HR services, directory" },
];

export default function DesignSystemPage() {
    return (
        <PageContainer>
            <div className="flex items-center gap-4">
                <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white"
                    style={{ background: "linear-gradient(135deg, #8B5CF6, #6366F1)" }}
                >
                    <Palette size={24} />
                </div>
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">Design System</h1>
                    <p className="mt-0.5 text-sm text-gray-500">
                        Color tokens, typography scale, spacing, and surface elevations for EmployeeConnect
                    </p>
                </div>
            </div>

            {/* Brand Colors */}
            <ECCard>
                <ECText variant="h2" className="mb-1">Brand Palette</ECText>
                <ECText variant="caption" className="mb-5">Core Forest Lake greens and neutral anchors</ECText>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {BRAND_COLORS.map((c) => (
                        <div key={c.name} className="overflow-hidden rounded-2xl border border-gray-100">
                            <div
                                className="flex h-20 items-end p-3 text-xs font-bold"
                                style={{ background: c.hex, color: c.text }}
                            >
                                {c.hex}
                            </div>
                            <div className="bg-white px-3 py-2 text-xs font-bold text-slate-800">{c.name}</div>
                        </div>
                    ))}
                </div>
            </ECCard>

            {/* Semantic Colors */}
            <ECCard>
                <ECText variant="h2" className="mb-1">Semantic Accents</ECText>
                <ECText variant="caption" className="mb-5">Used for status badges, module icons, and feedback</ECText>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {SEMANTIC_COLORS.map((c) => (
                        <div key={c.name} className="flex items-center gap-3 rounded-2xl border border-gray-100 p-3">
                            <span className="h-10 w-10 shrink-0 rounded-xl" style={{ background: c.hex }} />
                            <div>
                                <div className="text-sm font-bold text-slate-900">{c.name}</div>
                                <div className="text-xs text-gray-500">
                                    {c.hex} · {c.desc}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </ECCard>

            {/* Typography */}
            <ECCard>
                <ECText variant="h2" className="mb-1">Typography Scale</ECText>
                <ECText variant="caption" className="mb-5">Available via &lt;ECText variant=&quot;...&quot; /&gt;</ECText>
                <div className="divide-y divide-gray-100">
                    {Object.entries(ecTypeScale).map(([key, item]) => (
                        <div key={key} className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-baseline">
                            <ECText variant={key as keyof typeof ecTypeScale}>EmployeeConnect — {key}</ECText>
                            <span className="shrink-0 font-mono text-xs text-gray-400">{item.spec}</span>
                        </div>
                    ))}
                </div>
            </ECCard>

            {/* Elevation */}
            <ECCard>
                <ECText variant="h2" className="mb-1">Elevation Levels</ECText>
                <ECText variant="caption" className="mb-5">Four shadow levels on ECCard and ecElevation</ECText>
                <div className="grid grid-cols-2 gap-5 rounded-2xl bg-slate-50 p-4 lg:grid-cols-4">
                    {(
                        [
                            ["Flat", 0],
                            ["Subtle", 1],
                            ["Card", 2],
                            ["Modal", 3],
                        ] as const
                    ).map(([label, level]) => (
                        <ECCard key={level} elevation={level} radius="2xl" padding="sm" className="text-center">
                            <div className="text-sm font-bold text-slate-900">Level {level}</div>
                            <div className="text-xs text-gray-400">{label}</div>
                            <div className="mt-2 break-all font-mono text-[0.62rem] text-gray-300">
                                {ecElevation[level]}
                            </div>
                        </ECCard>
                    ))}
                </div>
            </ECCard>
        </PageContainer>
    );
}
