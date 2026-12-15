import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";

export type ECButtonVariant = "primary" | "secondary" | "outline" | "soft" | "danger" | "dangerSoft" | "ghost";
export type ECButtonSize = "xs" | "sm" | "md" | "lg";

const VARIANT_STYLES: Record<ECButtonVariant, string> = {
    primary:
        "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-[0_4px_14px_rgba(16,185,129,0.35)] hover:shadow-[0_6px_18px_rgba(16,185,129,0.45)]",
    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200",
    outline: "bg-white text-emerald-600 border-[1.5px] border-emerald-500 hover:bg-emerald-50",
    soft: "bg-emerald-50 text-emerald-600 hover:bg-emerald-100",
    danger:
        "bg-gradient-to-br from-red-500 to-red-600 text-white shadow-[0_4px_14px_rgba(239,68,68,0.3)] hover:shadow-[0_6px_18px_rgba(239,68,68,0.4)]",
    dangerSoft: "bg-red-50 text-red-500 hover:bg-red-100",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100",
};

const SIZE_STYLES: Record<ECButtonSize, string> = {
    xs: "px-2.5 py-1 text-[0.72rem] rounded-xl gap-1",
    sm: "px-3 py-1.5 text-[0.78rem] rounded-2xl gap-1.5",
    md: "px-5 py-2.5 text-[0.9rem] rounded-2xl gap-2",
    lg: "px-6 py-3.5 text-base rounded-2xl gap-2",
};

export interface ECButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ECButtonVariant;
    size?: ECButtonSize;
    icon?: ReactNode;
    loading?: boolean;
    fullWidth?: boolean;
}

export const ECButton = forwardRef<HTMLButtonElement, ECButtonProps>(function ECButton(
    {
        variant = "primary",
        size = "md",
        icon,
        loading,
        fullWidth,
        disabled,
        className,
        children,
        type = "button",
        ...props
    },
    ref
) {
    const isDisabled = disabled || loading;
    return (
        <button
            ref={ref}
            type={type}
            disabled={isDisabled}
            className={cn(
                "inline-flex items-center justify-center font-bold transition-all duration-150 outline-none",
                "focus-visible:ring-4 focus-visible:ring-emerald-500/30",
                "enabled:hover:-translate-y-px enabled:active:translate-y-0 enabled:active:scale-[0.97]",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                VARIANT_STYLES[variant],
                SIZE_STYLES[size],
                fullWidth && "w-full",
                className
            )}
            {...props}
        >
            {loading ? <Loader2 size={16} className="animate-spin" /> : icon}
            {children}
        </button>
    );
});

const ICON_TONES: Record<string, string> = {
    white: "bg-white text-gray-500 shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:text-gray-800",
    gray: "bg-gray-100 text-gray-600 hover:bg-gray-200",
    primary: "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-[0_4px_14px_rgba(16,185,129,0.35)]",
};

export interface ECIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    label: string;
    tone?: "white" | "gray" | "primary";
}

export function ECIconButton({ label, tone = "gray", className, children, type = "button", ...props }: ECIconButtonProps) {
    return (
        <button
            type={type}
            aria-label={label}
            title={label}
            className={cn(
                "w-9 h-9 rounded-xl inline-flex items-center justify-center transition-all outline-none",
                "focus-visible:ring-4 focus-visible:ring-emerald-500/30 active:scale-90",
                ICON_TONES[tone],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}
