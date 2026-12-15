import {
    Briefcase,
    CalendarDays,
    Cake,
    CheckCircle2,
    ClipboardList,
    GraduationCap,
    Megaphone,
} from "lucide-react";

/**
 * Icon and color of each notification type.
 * `color` is a key from style/navColors.js (row tint, unread dot, icon).
 * To add a type: add an entry here, then use its key as `type` in the data.
 */
export const NOTIFICATION_TYPES = {
    announcement: { icon: Megaphone, color: "orange" },
    birthday: { icon: Cake, color: "pink" },
    policy: { icon: ClipboardList, color: "violet" },
    request: { icon: CheckCircle2, color: "brand" },
    job: { icon: Briefcase, color: "indigo" },
    training: { icon: GraduationCap, color: "rose" },
    event: { icon: CalendarDays, color: "blue" },
};

// Used when a notification has an unknown type
export const DEFAULT_NOTIFICATION_TYPE = NOTIFICATION_TYPES.announcement;