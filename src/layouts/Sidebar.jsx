import { useEffect, useRef } from "react";
import { ChevronDown, ChevronRight, ChevronUp, X } from "lucide-react";
import { Logo, ProfileAvatar } from "@/components";
import { NAV_ITEMS } from "@/config/navigation.config";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useActiveNavItem } from "@/hooks/useActiveNavItem";
import { useExpandableGroups } from "@/hooks/useExpandableGroups";
import { useSlidingIndicator } from "@/hooks/useSlidingIndicator";
import { useScrollFade } from "@/hooks/useScrollFade";
import { getNavColor } from "@/style/navColors";
import SidebarNavItem from "./SidebarNavItem";

import { NavLink } from "react-router-dom";
import { ROUTES } from "@/constants/routes";

// Slide animation: duration and easing of the bar (change to taste)
const SLIDE = "350ms cubic-bezier(0.4, 0, 0.2, 1)";

/**
 * Left sidebar, three stacked sections:
 *  1. Logo, company name and search (stay put)
 *  2. Navigation (scrolls on its own if the menu gets long)
 *  3. Signed-in user card (pinned to the bottom)
 * Menu entries come from config/navigation.config.js.
 *
 * Responsive: fixed and always visible from lg (1024px) up; below that it is
 * a drawer (see "sidebar-drawer" in style/theme.css).
 *
 * Props:
 *  - isOpen   drawer open state (small screens only)
 *  - onClose  called when the X button is pressed
 */
export default function Sidebar({ isOpen = false, onClose = () => { } }) {
    const { user } = useAuth();

    // Which item matches the URL, which group it belongs to, and its color
    const { activeId, parentId, color } = useActiveNavItem();

    // Groups start collapsed, EXCEPT the one containing the current page
    const { isOpen: isGroupOpen, toggle, open, openIds } = useExpandableGroups(
        parentId ? { [parentId]: true } : {}
    );

    // When navigation lands on a sub-item (e.g. browser back/forward),
    // open its group.
    useEffect(() => {
        if (parentId) open(parentId);
    }, [parentId, open]);

    // --- Sliding bar ---
    const navRef = useRef(null);

    // If the active page is inside a collapsed group, the bar points at the
    // group header instead (the sub-item isn't visible).
    const barTarget = parentId && !isGroupOpen(parentId) ? parentId : activeId;

    // openIds.join() re-measures whenever a group opens/closes (rows move)
    const bar = useSlidingIndicator(navRef, barTarget, openIds.join(","));

    // Shows fades/arrows when the menu has more content above or below.
    // openIds.join() re-checks when a group opens/closes (height changes).
    const fade = useScrollFade(navRef, openIds.join(","));

    return (
        <aside
            data-open={isOpen}
            // z-40: above the drawer overlay (z-30) and the top bar (z-20).
            // max-w-[85vw]: on very narrow phones the drawer never covers the whole
            // screen, so there is always some overlay left to tap.
            className="sidebar-drawer fixed left-0 top-0 z-40 flex h-dvh w-(--sidebar-width) max-w-[85vw] flex-col bg-white"
            style={{ boxShadow: "rgba(0, 0, 0, 0.07) 4px 0px 28px" }}
        >
            {/* --- 1. Logo ---
            Same height as the top bar (--topbar-height in style/theme.css).
            No padding and no border: the logo fills the whole block. */}
            <div className="relative mb-3 flex h-(--topbar-height) shrink-0 items-center px-5">
                {/* Close button on the right */}
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close menu"
                    className="clickable-grow absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl bg-slate-100 text-slate-500 lg:hidden"
                >
                    <X className="h-4 w-4" />
                </button>

                {/* Logo on the left */}
                <div className="flex justify-start">
                    <Logo className="block max-h-[45px] w-auto lg:max-h-[65px]" />
                </div>
            </div>
            
            {/* --- 2. Scrollable navigation ---
            The wrapper holds the fades on top of the scrolling <nav>.
            The scrollbar is hidden (scrollbar-hidden, style/theme.css); the fades
            and arrows tell the user there is more to scroll. */}
            <div className="relative min-h-0 flex-1">
                {/* "relative" on the nav is required: the sliding bar is positioned
                against it, and rows are measured relative to it. */}
                <nav
                    ref={navRef}
                    className="scrollbar-hidden relative h-full space-y-0.5 overflow-y-auto px-3 pb-2"
                >
                    {NAV_ITEMS.map((item) => (
                        <SidebarNavItem
                            key={item.id}
                            item={item}
                            isOpen={isGroupOpen(item.id)}
                            onToggle={() => toggle(item.id)}
                            isChildActive={parentId === item.id}
                            activeId={activeId}
                        />
                    ))}

                    {/* The single sliding bar (all dynamic values are inline styles) */}
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-6 top-0 w-1 rounded-full"
                        style={{
                            height: bar.height,
                            transform: `translateY(${bar.top}px)`,
                            backgroundColor: getNavColor(color).main,
                            opacity: bar.visible ? 1 : 0,
                            transition: bar.animate
                                ? `transform ${SLIDE}, height ${SLIDE}, background-color ${SLIDE}, opacity 200ms ease`
                                : "none",
                        }}
                    />
                </nav>

                {/* Top fade + arrow: visible when there is content above */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 flex h-10 items-start justify-center text-slate-400 transition-opacity duration-200"
                    style={{
                        background: "linear-gradient(to bottom, #ffffff 25%, rgba(255,255,255,0))",
                        opacity: fade.top ? 1 : 0,
                    }}
                >
                    <ChevronUp className="mt-0.5 h-4 w-4" />
                </div>

                {/* Bottom fade + arrow: visible when there is content below */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 flex h-10 items-end justify-center text-slate-400 transition-opacity duration-200"
                    style={{
                        background: "linear-gradient(to top, #ffffff 25%, rgba(255,255,255,0))",
                        opacity: fade.bottom ? 1 : 0,
                    }}
                >
                    <ChevronDown className="mb-0.5 h-4 w-4" />
                </div>
            </div>

            {/* --- 3. User area pinned at the bottom: 300 x 120 --- */}
            <div className="flex h-[120px] w-full shrink-0 items-center border-t border-slate-100 px-[15px]">
                <NavLink
                    to={ROUTES.PROFILE}
                    end
                    className="clickable-slide flex w-full items-center gap-3 rounded-2xl border p-3 text-left"
                    // On the profile page: mint background + mint border (the selected look).
                    // Otherwise: the normal grey card with a transparent border.
                    style={({ isActive }) =>
                        isActive
                            ? {
                                backgroundColor: "rgba(16, 185, 129, 0.06)",
                                borderColor: "rgba(16, 185, 129, 0.25)",
                            }
                            : { backgroundColor: "#f8fafc", borderColor: "transparent" }
                    }
                >
                    {/* Profile avatar. The settings are chosen HERE, not inside ProfileAvatar.
                    To change the look, edit size / shape / variant / color. */}
                    <ProfileAvatar
                        name={user.fullName}
                        src={user.avatarUrl}
                        size={45}
                        shape="squircle"
                        variant="gradient"
                        color={getNavColor("brand")}
                    />
                    <span className="min-w-0 flex-1 leading-tight">
                        <span className="block text-sm font-bold text-slate-900">
                            {user.fullName}
                        </span>
                        <span className="block text-xs text-slate-400">
                            {user.role} · {user.company}
                        </span>
                    </span>
                    <ChevronRight size={14} className="shrink-0 text-slate-300" />
                </NavLink>
            </div>
        </aside>
    );
}