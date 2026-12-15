import { cn } from "@/utils/cn";

// Used when no color is given (brand green)
const DEFAULT_ACTIVE_STYLE = { backgroundColor: "#d1fae5", color: "#059669" };

/**
 * Rounded square holding an icon (used in sidebar menu items).
 * Sizes: normal = 45x45 box with a 20x20 icon; small = compact (sub-menus).
 * Props:
 *  - icon         lucide icon component
 *  - active       uses activeStyle when true, grey otherwise
 *  - activeStyle  inline style for the active state, e.g. { backgroundColor, color }
 *  - small        compact size for sub-menu items
 */
export default function IconBox({
    icon: Icon,
    active = false,
    small = false,
    activeStyle = DEFAULT_ACTIVE_STYLE,
}) {
    return (
        <span
            className={cn(
                "flex shrink-0 items-center justify-center rounded-xl transition-colors duration-300",
                small ? "h-7 w-7" : "h-[45px] w-[45px]",
                !active && "bg-slate-100 text-slate-400"
            )}
            style={active ? activeStyle : undefined}
        >
            {/* size is in px, so it ignores the 20px root font size */}
            <Icon size={small ? 14 : 20} />
        </span>
    );
}