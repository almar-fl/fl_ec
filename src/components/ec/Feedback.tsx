import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { ECCard } from "./Card";

const ALERT_TONES = {
    success: { box: "bg-emerald-50 border-emerald-200 text-emerald-800", icon: "text-emerald-600", Icon: CheckCircle2 },
    warning: { box: "bg-amber-50 border-amber-200 text-amber-900", icon: "text-amber-500", Icon: Info },
    danger: { box: "bg-red-50 border-red-200 text-red-800", icon: "text-red-500", Icon: AlertCircle },
    info: { box: "bg-sky-50 border-sky-200 text-sky-800", icon: "text-sky-500", Icon: Info },
};

export interface ECAlertProps {
    tone?: keyof typeof ALERT_TONES;
    title: string;
    children?: ReactNode;
    onClose?: () => void;
}

export function ECAlert({ tone = "info", title, children, onClose }: ECAlertProps) {
    const cfg = ALERT_TONES[tone] ?? ALERT_TONES.info;
    const Icon = cfg.Icon;
    return (
        <div role="alert" className={cn("flex items-start gap-3 px-4 py-3 rounded-2xl border", cfg.box)}>
            <Icon size={16} className={cn("shrink-0 mt-0.5", cfg.icon)} />
            <div className="flex-1">
                <div className="font-bold text-sm">{title}</div>
                {children && <div className="text-[0.8rem] opacity-80 mt-0.5 leading-relaxed">{children}</div>}
            </div>
            {onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Dismiss"
                    className="opacity-50 hover:opacity-100 transition-opacity"
                >
                    <X size={14} />
                </button>
            )}
        </div>
    );
}

export interface ECEmptyStateProps {
    emoji: string;
    title: string;
    description?: string;
    action?: ReactNode;
}

export function ECEmptyState({ emoji, title, description, action }: ECEmptyStateProps) {
    return (
        <ECCard padding="lg" className="flex flex-col items-center gap-3 text-center">
            <div className="text-[2.5rem]" aria-hidden="true">
                {emoji}
            </div>
            <div className="font-bold text-base text-gray-700">{title}</div>
            {description && <div className="text-sm text-gray-400 max-w-xs">{description}</div>}
            {action && <div className="mt-2">{action}</div>}
        </ECCard>
    );
}

export interface ECListRowProps {
    color?: string;
    title: string;
    subtitle?: string;
    trailing?: ReactNode;
}

export function ECListRow({ color = "#059669", title, subtitle, trailing }: ECListRowProps) {
    return (
        <div className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
            <div className="flex-1 min-w-0">
                <div className="font-bold text-sm text-slate-900">{title}</div>
                {subtitle && <div className="text-xs text-gray-400">{subtitle}</div>}
            </div>
            {trailing}
        </div>
    );
}
