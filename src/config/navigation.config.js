import {
    LayoutGrid,
    Megaphone,
    Cake,
    GraduationCap,
    Wrench,
    BookOpen,
    ClipboardList,
    CalendarCheck,
    ScrollText,
    FileText,
    Scale,
    Briefcase,
    Users,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";

/**
 * Sidebar menu definition. The sidebar renders directly from this list.
 *
 * Item shape:
 *  - id       unique key (also used to track open/closed state of groups)
 *  - label    text shown in the menu
 *  - icon     a lucide-react icon component
 *  - color    color key from style/navColors.js (active highlight + bar).
 *             Sub-items inherit their parent's color unless they set their own.
 *  - path     where the item navigates to (leaf items only)
 *  - children optional sub-items; an item with children is an expandable
 *             group and does NOT need a path
 *  - disabled optional; true = grayed out and not clickable (not deployed yet)
 *
 * To add a menu item: add an entry here, add its path in constants/routes.js,
 * and register the page in app/router/routes.config.js.
 */
export const NAV_ITEMS = [
    { id: "home", label: "Home", icon: LayoutGrid, color: "brand", path: ROUTES.HOME },
    { id: "announcements", label: "Announcements", icon: Megaphone, color: "orange", path: ROUTES.ANNOUNCEMENTS },
    { id: "birthdays", label: "Birthdays", icon: Cake, color: "pink", path: ROUTES.BIRTHDAYS },

    // Moved up so the available menus sit together at the top
    { id: "leaders", label: "Our Leaders", icon: Users, color: "orange", path: ROUTES.OUR_LEADERS },

    // Not deployed yet: shown grayed out and not clickable
    { id: "talent", label: "Talent Development", icon: GraduationCap, color: "orange", path: ROUTES.TALENT_DEVELOPMENT, disabled: true },

    {
        id: "hr",
        label: "HR Services",
        icon: Wrench,
        color: "indigo",
        disabled: true,
        children: [
            { id: "onboarding", label: "Onboarding", icon: BookOpen, path: ROUTES.ONBOARDING },
            { id: "requests", label: "All Requests", icon: ClipboardList, path: ROUTES.ALL_REQUESTS },
            { id: "room-booking", label: "Room Booking", icon: CalendarCheck, path: ROUTES.ROOM_BOOKING },
            { id: "policies", label: "Policies", icon: ScrollText, path: ROUTES.POLICIES },
        ],
    },

    { id: "forms", label: "Forms", icon: FileText, color: "indigo", path: ROUTES.FORMS, disabled: true },
    { id: "code-of-conduct", label: "Code of Conduct", icon: Scale, color: "violet", path: ROUTES.CODE_OF_CONDUCT, disabled: true },
    { id: "careers", label: "Careers", icon: Briefcase, color: "blue", path: ROUTES.CAREERS, disabled: true },
];