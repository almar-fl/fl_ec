import {
    LayoutGrid,
    Megaphone,
    Cake,
    Calendar,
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
    Network,
    Palette,
    Component,
    ShieldCheck,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";

export interface NavItem {
    id: string;
    label: string;
    icon: any;
    color?: string;
    path?: string;
    disabled?: boolean;
    children?: NavItem[];
}

/**
 * Sidebar menu definition. The sidebar renders directly from this list.
 */
export const NAV_ITEMS: NavItem[] = [
    { id: "home", label: "Home", icon: LayoutGrid, color: "brand", path: ROUTES.HOME },
    { id: "announcements", label: "Announcements", icon: Megaphone, color: "orange", path: ROUTES.ANNOUNCEMENTS },
    { id: "birthdays", label: "Birthdays", icon: Cake, color: "pink", path: ROUTES.BIRTHDAYS },
    { id: "events", label: "Events", icon: Calendar, color: "brand", path: ROUTES.EVENTS },
    { id: "leaders", label: "Our Leaders", icon: Users, color: "orange", path: ROUTES.OUR_LEADERS },
    { id: "org-chart", label: "Org Chart & Directory", icon: Network, color: "indigo", path: ROUTES.ORG_CHART },

    {
        id: "hr",
        label: "HR Services",
        icon: Wrench,
        color: "indigo",
        children: [
            { id: "room-booking", label: "Room Booking", icon: CalendarCheck, path: ROUTES.ROOM_BOOKING },
            { id: "policies", label: "Policies", icon: ScrollText, path: ROUTES.POLICIES },
            { id: "onboarding", label: "Onboarding", icon: BookOpen, path: ROUTES.ONBOARDING },
            { id: "requests", label: "All Requests", icon: ClipboardList, path: ROUTES.ALL_REQUESTS },
        ],
    },

    { id: "forms", label: "Forms", icon: FileText, color: "indigo", path: ROUTES.FORMS },
    { id: "careers", label: "Careers", icon: Briefcase, color: "blue", path: ROUTES.CAREERS },

    // Coming soon
    { id: "talent", label: "Talent Development", icon: GraduationCap, color: "orange", path: ROUTES.TALENT_DEVELOPMENT, disabled: true },
    { id: "code-of-conduct", label: "Code of Conduct", icon: Scale, color: "violet", path: ROUTES.CODE_OF_CONDUCT, disabled: true },

    // Admin & Design System
    { id: "admin", label: "Admin Panel", icon: ShieldCheck, color: "brand", path: ROUTES.ADMIN },
    { id: "design-system", label: "Design System", icon: Palette, color: "violet", path: ROUTES.DESIGN_SYSTEM },
    { id: "components", label: "Component Library", icon: Component, color: "blue", path: ROUTES.COMPONENTS },
];