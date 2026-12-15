import type { HTMLAttributes, ReactNode } from "react";
import { Calendar, Clock, MapPin, Users, ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { ECChip, ECStatusBadge } from "./Badge";
import { ecElevation } from "./tokens";

const PADDING = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-10",
};

export interface ECCardProps extends HTMLAttributes<HTMLDivElement> {
    elevation?: 0 | 1 | 2 | 3;
    padding?: "none" | "sm" | "md" | "lg";
    radius?: "2xl" | "3xl";
}

export function ECCard({ elevation = 2, padding = "md", radius = "3xl", className, ...props }: ECCardProps) {
    return (
        <div
            className={cn(
                "bg-white",
                radius === "3xl" ? "rounded-3xl" : "rounded-2xl",
                ecElevation[elevation],
                PADDING[padding],
                className
            )}
            {...props}
        />
    );
}

const STAT_TONES = {
    indigo: { bg: "bg-indigo-50", fg: "text-indigo-500" },
    emerald: { bg: "bg-emerald-50", fg: "text-emerald-600" },
    amber: { bg: "bg-amber-50", fg: "text-amber-500" },
    pink: { bg: "bg-pink-50", fg: "text-pink-500" },
    cyan: { bg: "bg-cyan-50", fg: "text-cyan-600" },
};

export interface ECStatCardProps {
    icon: ReactNode;
    value: string | number;
    label: string;
    delta?: string;
    tone?: keyof typeof STAT_TONES;
}

export function ECStatCard({ icon, value, label, delta, tone = "indigo" }: ECStatCardProps) {
    const t = STAT_TONES[tone] ?? STAT_TONES.indigo;
    return (
        <div className={cn("flex items-center gap-3 px-4 py-4 rounded-2xl", ecElevation[1], t.bg)}>
            <div className={cn("w-11 h-11 rounded-2xl bg-white flex items-center justify-center shrink-0", t.fg)}>
                {icon}
            </div>
            <div>
                <div className={cn("text-[1.4rem] font-extrabold leading-none", t.fg)}>{value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                {delta && <div className={cn("text-[0.7rem] mt-px", t.fg)}>{delta}</div>}
            </div>
        </div>
    );
}

export interface ECRoomCardProps {
    name: string;
    location: string;
    capacity: number;
    amenities?: string[];
    selected?: boolean;
    color?: string;
    onClick?: () => void;
}

export function ECRoomCard({ name, location, capacity, amenities = [], selected, color = "#059669", onClick }: ECRoomCardProps) {
    const Tag = onClick ? "button" : "div";
    return (
        <Tag
            type={onClick ? "button" : undefined}
            onClick={onClick}
            className={cn(
                "block w-full text-left rounded-2xl overflow-hidden bg-white transition-all outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30",
                onClick && "hover:-translate-y-0.5 cursor-pointer",
                selected ? "border-2" : "border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
            )}
            style={
                selected
                    ? { borderColor: color, boxShadow: `0 0 0 4px ${color}21, 0 4px 20px rgba(0,0,0,0.10)` }
                    : undefined
            }
        >
            <div className="h-[5px]" style={{ background: color }} />
            <div className="px-4 py-3">
                <div className="flex items-start justify-between gap-2">
                    <div>
                        <div className="font-bold text-[0.9rem] text-gray-900">{name}</div>
                        <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                            <MapPin size={11} />
                            {location}
                        </div>
                    </div>
                    <div
                        className="flex items-center gap-1 px-2 py-1 rounded-lg text-[0.72rem] font-bold"
                        style={{ background: `${color}1A`, color }}
                    >
                        <Users size={11} />
                        {capacity}
                    </div>
                </div>
                {amenities.length > 0 && (
                    <div className="flex gap-1 mt-2 flex-wrap">
                        {amenities.map((a) => (
                            <ECChip key={a}>{a}</ECChip>
                        ))}
                    </div>
                )}
            </div>
        </Tag>
    );
}

export interface ECBookingCardProps {
    title: string;
    room: string;
    date: string;
    time: string;
    attendees?: number;
    status: string;
    color?: string;
}

export function ECBookingCard({ title, room, date, time, attendees, status, color = "#059669" }: ECBookingCardProps) {
    return (
        <div className="rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
            <div className="h-1" style={{ background: color }} />
            <div className="px-4 py-3 flex items-start gap-3">
                <div className="flex-1 min-w-0">
                    <div className="font-bold text-[0.9rem] text-gray-900 truncate">{title}</div>
                    <div className="font-semibold text-[0.78rem] mt-px" style={{ color }}>
                        {room}
                    </div>
                    <div className="flex gap-3 mt-1.5 flex-wrap text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                            <Calendar size={11} />
                            {date}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock size={11} />
                            {time}
                        </span>
                        {attendees != null && (
                            <span className="flex items-center gap-1">
                                <Users size={11} />
                                {attendees}
                            </span>
                        )}
                    </div>
                </div>
                <ECStatusBadge status={status} className="px-2.5 text-[0.72rem]" />
            </div>
        </div>
    );
}

export interface ECQuickActionCardProps {
    icon: ReactNode;
    title: string;
    description: string;
    onClick?: () => void;
}

export function ECQuickActionCard({ icon, title, description, onClick }: ECQuickActionCardProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={cn(
                "block w-full text-left p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 outline-none",
                ecElevation[1],
                "transition-all hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:ring-4 focus-visible:ring-emerald-500/30"
            )}
        >
            <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-emerald-600/15 text-emerald-600 flex items-center justify-center">
                    {icon}
                </div>
                <ArrowUpRight size={16} className="text-emerald-600 opacity-50" />
            </div>
            <div className="font-bold text-[0.9rem] text-slate-900 mt-2.5">{title}</div>
            <div className="text-xs text-gray-500 mt-0.5">{description}</div>
        </button>
    );
}
