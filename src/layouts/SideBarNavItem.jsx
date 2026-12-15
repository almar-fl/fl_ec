import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { IconBox } from "@/components";
import { getNavColor } from "@/style/navColors";
import { cn } from "@/utils/cn";

// Classes shared by every menu row ("clickable" = grow-on-hover animation)
const baseClass = "clickable-slide flex w-full items-center gap-3 text-left";

// Right padding reserved for the sliding bar (pr-7 = 35px).
// Text wraps before it reaches this space, so it never runs under the bar.
// If you move or thicken the bar in Sidebar.jsx, adjust this too.
const BAR_SPACE = "pr-7";

// Every top-level row is exactly 270 x 75px, with no gap between rows.
const ROW_SIZE = "h-[75px] w-[270px]";

// Label text: min-w-0 lets the flex child shrink so long labels wrap
// onto a second line instead of overflowing.
const labelClass = "min-w-0 flex-1 break-words leading-snug";

function DisabledRow({ item }) {
    return (
        <div
            aria-disabled="true"
            title="Coming soon"
            // No BAR_SPACE here: the sliding bar never points at a disabled
            // row, so the space is given to the label instead (pr-3).
            className={cn(
                "flex w-full cursor-not-allowed select-none items-center gap-3 rounded-2xl pl-3 pr-3",
                ROW_SIZE
            )}
            style={{ color: "#9ca3af" }}
        >
            <span className="flex opacity-50">
                <IconBox icon={item.icon} />
            </span>

            {/* break-normal: wrap between words only, never inside a word */}
            <span
                className="min-w-0 flex-1 break-normal text-[19px] leading-snug opacity-60"
            >
                {item.label}
            </span>

            <span
                className="shrink-0 rounded-full px-[8px] py-[3px] text-[10px] font-bold uppercase tracking-wider"
                style={{ backgroundColor: "#e5e7eb", color: "#6b7280" }}
            >
                Soon
            </span>
        </div>
    );
}

/**
 * A single clickable link (top-level item or sub-item).
 * `isActive` comes from the Sidebar (the same value the sliding bar uses), so
 * detail pages such as /Announcements/123 keep their menu item highlighted.
 * data-nav-id lets the sliding bar find this row (see useSlidingIndicator).
 * `colorKey` picks the active colors; `small` renders the compact sub-item.
 */
function NavLeaf({ item, colorKey, isActive = false, small = false }) {
    const colors = getNavColor(colorKey);

    return (
        <Link
            to={item.path}
            data-nav-id={item.id}
            aria-current={isActive ? "page" : undefined}
            className={cn(
                baseClass,
                BAR_SPACE,
                small ? "rounded-xl py-2 pl-2 text-sm" : cn(ROW_SIZE, "rounded-2xl pl-3"),
                !isActive && "text-slate-500 hover:bg-slate-50"
            )}
            style={
                isActive
                    ? { backgroundColor: colors.tint, color: colors.text }
                    : undefined
            }
        >
            <IconBox
                icon={item.icon}
                active={isActive}
                activeStyle={{ backgroundColor: colors.soft, color: colors.text }}
                small={small}
            />
            <span
                className={cn(
                    labelClass,
                    !small && "text-[19px]",
                    isActive && "font-bold"
                )}
            >
                {item.label}
            </span>
        </Link>
    );
}

/**
 * One sidebar entry. Renders either:
 *  - a plain link (item has no children), or
 *  - an expandable group (item has children) with its sub-items.
 * Open/closed state is owned by the parent Sidebar.
 *
 * `isChildActive` = one of this group's sub-items is the current page, so
 * the header is tinted too (useful while the group is collapsed).
 */
export default function SidebarNavItem({
    item,
    isOpen,
    onToggle,
    isChildActive = false,
    activeId = null,
}) {

    // Not deployed yet: grayed out, not clickable (also hides sub-items)
    if (item.disabled) return <DisabledRow item={item} />;

    // Plain link
    if (!item.children) {
        return (
            <NavLeaf
                item={item}
                colorKey={item.color}
                isActive={activeId === item.id}
            />
        );
    }

    const colors = getNavColor(item.color);

    // Expandable group
    return (
        <div>
            {/* Group header: toggles the sub-menu instead of navigating */}
            <button
                onClick={onToggle}
                aria-expanded={isOpen}
                data-nav-id={item.id}
                className={cn(
                    baseClass,
                    BAR_SPACE,
                    ROW_SIZE,
                    "rounded-2xl pl-3",
                    !isChildActive && "text-slate-500 hover:bg-slate-50"
                )}
                style={
                    isChildActive
                        ? { backgroundColor: colors.tint, color: colors.text }
                        : undefined
                }
            >
                <IconBox
                    icon={item.icon}
                    active={isChildActive}
                    activeStyle={{ backgroundColor: colors.soft, color: colors.text }}
                />
                <span
                    className={cn(
                        labelClass,
                        "text-sm",
                        isChildActive && "font-bold" // bold when one of its sub-items is the current page
                    )}
                >
                    {item.label}
                </span>
                {/* shrink-0 keeps the chevron from being squeezed by long labels */}
                <ChevronDown
                    className={cn(
                        "h-4 w-4 shrink-0 text-slate-400 transition-transform",
                        isOpen && "rotate-180" // arrow flips when open
                    )}
                />
            </button>

            {/* Sub-items, indented with a vertical guide line */}
            {isOpen && (
                <div className="ml-8 border-l border-slate-200 pl-3">
                    {item.children.map((child) => (
                        <NavLeaf
                            key={child.id}
                            item={child}
                            colorKey={child.color ?? item.color}
                            isActive={activeId === child.id}
                            small
                        />
                    ))}
                </div>
            )}
        </div>
    );
}