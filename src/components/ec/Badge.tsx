import type { ReactNode } from "react";
import { CheckCircle2, LogIn, Hourglass, XCircle, Ban, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

const STATUS_CONFIG: Record<string, { label: string; cls: string; Icon?: LucideIcon }> = {
    approved: { label: "Approved", cls: "bg-emerald-50 text-emerald-700", Icon: CheckCircle2 },
    checkedIn: { label: "Checked In", cls: "bg-emerald-100 text-emerald-700", Icon: LogIn },
    "checked-in": { label: "Checked In", cls: "bg-emerald-100 text-emerald-700", Icon: LogIn },
    pending: { label: "Pending", cls: "bg-amber-50 text-amber-600", Icon: Hourglass },
    rejected: { label: "Rejected", cls: "bg-red-50 text-red-600", Icon: XCircle },
    expired: { label: "Expired", cls: "bg-gray-100 text-gray-500", Icon: Ban },
    live: { label: "Live", cls: "bg-emerald-50 text-emerald-700" },
    upcoming: { label: "Upcoming", cls: "bg-cyan-50 text-cyan-700" },
    published: { label: "Published", cls: "bg-indigo-50 text-indigo-600" },
    recurring: { label: "Recurring", cls: "bg-violet-50 text-violet-700" },
    draft: { label: "Draft", cls: "bg-gray-50 text-gray-500" },
};

export interface ECStatusBadgeProps {
    status?: string;
    label?: string;
    showIcon?: boolean;
    className?: string;
}

export function ECStatusBadge({ status = "draft", label, showIcon = true, className }: ECStatusBadgeProps) {
    const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.draft;
    const Icon = cfg.Icon;
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[0.78rem] font-bold whitespace-nowrap",
                cfg.cls,
                className
            )}
        >
            {showIcon && Icon && <Icon size={13} />}
            {label ?? cfg.label}
        </span>
    );
}

export function ECTag({ label, color = "#059669" }: { label: string; color?: string }) {
    return (
        <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.72rem] font-semibold"
            style={{ background: `${color}1A`, color }}
        >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
            {label}
        </span>
    );
}

export function ECChip({ children }: { children: ReactNode }) {
    return (
        <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[0.68rem] font-medium">
            {children}
        </span>
    );
}

const DOT_TONES: Record<string, string> = {
    unread: "bg-red-500",
    new: "bg-amber-500",
    online: "bg-emerald-500",
};

export function ECDot({ tone = "online", label }: { tone?: "unread" | "new" | "online"; label?: string }) {
    return (
        <span className="inline-flex items-center gap-2">
            <span className={cn("w-2.5 h-2.5 rounded-full", DOT_TONES[tone])} />
            {label && <span className="text-xs text-gray-500">{label}</span>}
        </span>
    );
}
