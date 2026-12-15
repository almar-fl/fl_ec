import { cn } from "@/utils/cn";

/**
 * Generic text input with an optional leading icon, for forms.
 * (The sidebar search has its own component: layouts/SidebarSearch.jsx.)
 *
 * Props:
 *  - icon            lucide icon component
 *  - iconSize        icon size in px (default 16)
 *  - className       wrapper classes
 *  - inputClassName  input classes
 * Other props (placeholder, value, onChange, type...) go to the <input>.
 */
export default function TextField({
    icon: Icon,
    iconSize = 14,
    className,
    inputClassName,
    ...props
}) {
    return (
        <div
            className={cn(
                "flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2.5",
                className
            )}
        >
            {Icon && <Icon size={iconSize} className="shrink-0 text-slate-400" />}
            <input
                className={cn(
                    "w-full bg-transparent text-sm outline-none placeholder:text-slate-400",
                    inputClassName
                )}
                {...props}
            />
        </div>
    );
}