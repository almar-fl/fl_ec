import { useMemo } from "react";
import { matchPath, useLocation } from "react-router-dom";
import { NAV_ITEMS } from "@/config/navigation.config";

/**
 * Works out which sidebar item matches the current URL.
 * Detail pages count too: /Announcements/1 keeps "Announcements" active.
 *
 * Matching rule:
 *  - Home ("/") matches only the exact home page (otherwise it would match everything).
 *  - Every other item matches its own page AND any page under it (end: false).
 *
 * @returns {{
 *   item: object | null,       the active nav item itself (icon, label...)
 *   activeId: string | null,   id of the active item (leaf or sub-item)
 *   parentId: string | null,   id of its group, if it is a sub-item
 *   color: string | undefined  color key (sub-items inherit the group's)
 * }}
 */
export function useActiveNavItem() {
    const { pathname } = useLocation();

    return useMemo(() => {
        // Home must match exactly; other paths also match their sub-pages.
        const matches = (path) =>
            matchPath({ path, end: path === "/" }, pathname);

        for (const item of NAV_ITEMS) {
            // Top-level link
            if (item.path && matches(item.path)) {
                return { item, activeId: item.id, parentId: null, color: item.color };
            }
            // Sub-item inside a group
            const child = item.children?.find((c) => matches(c.path));
            if (child) {
                return {
                    item: child,
                    activeId: child.id,
                    parentId: item.id,
                    color: child.color ?? item.color,
                };
            }
        }
        return { item: null, activeId: null, parentId: null, color: undefined };
    }, [pathname]);
}