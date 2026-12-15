import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export interface ECTabItem {
    value: string;
    label: string;
    icon?: ReactNode;
    count?: number;
}

export interface ECTabsProps {
    items?: ECTabItem[];
    value: string;
    onChange: (value: string) => void;
    variant?: "pill" | "segmented";
}

export function ECTabs({ items = [], value, onChange, variant = "pill" }: ECTabsProps) {
    const isSegmented = variant === "segmented";
    return (
        <div
            role="tablist"
            className={cn(
                "inline-flex gap-1 p-1",
                isSegmented ? "rounded-xl bg-gray-100" : "rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
            )}
        >
            {items.map((item) => {
                const active = item.value === value;
                return (
                    <button
                        key={item.value}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => onChange(item.value)}
                        className={cn(
                            "inline-flex items-center gap-1.5 transition-all outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30",
                            isSegmented ? "px-3 py-1.5 rounded-lg text-[0.78rem]" : "px-4 py-2 rounded-xl text-sm",
                            active
                                ? isSegmented
                                    ? "bg-white text-slate-900 font-bold shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                                    : "bg-emerald-600 text-white font-bold"
                                : "text-gray-500 font-medium hover:text-gray-800"
                        )}
                    >
                        {item.icon}
                        {item.label}
                        {item.count != null && (
                            <span className={cn("text-xs", active ? "opacity-80" : "opacity-60")}>
                                ({item.count})
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}
