import {
    LayoutGrid,
    Megaphone,
    Cake,
    Crown,
    GraduationCap,
    Wrench,
    Scale,
    Briefcase,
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
 * Sidebar menu definition — matches the Figma Make prototype 1-to-1.
 */
export const NAV_ITEMS: NavItem[] = [
    { id: "home", label: "Home", icon: LayoutGrid, color: "brand", path: ROUTES.HOME },
    { id: "announcements", label: "Announcements", icon: Megaphone, color: "orange", path: ROUTES.ANNOUNCEMENTS },
    { id: "birthdays", label: "Birthdays", icon: Cake, color: "pink", path: ROUTES.BIRTHDAYS },
    { id: "leaders", label: "Organization", icon: Crown, color: "orange", path: ROUTES.OUR_LEADERS },

    // Coming soon (shown dimmed with "SOON" pill, matching Figma)
    { id: "talent", label: "Talent Development", icon: GraduationCap, color: "orange", path: ROUTES.TALENT_DEVELOPMENT, disabled: true },
    { id: "hr", label: "HR Services", icon: Wrench, color: "indigo", disabled: true },
    { id: "code-of-conduct", label: "Code of Conduct", icon: Scale, color: "violet", path: ROUTES.CODE_OF_CONDUCT, disabled: true },
    { id: "careers", label: "Careers", icon: Briefcase, color: "blue", path: ROUTES.CAREERS, disabled: true },
];
