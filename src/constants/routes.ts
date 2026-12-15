/**
 * Central list of every URL path in the app (without the /EmployeeConnect
 * prefix, which comes from Vite's `base` and the router's basename).
 * Always use ROUTES.X instead of typing "/path" by hand.
 *
 * Resulting URLs: domain/EmployeeConnect/ (Home),
 * domain/EmployeeConnect/Announcements, etc.
 * Matching is NOT case-sensitive, so /announcements also opens the page.
 */
export const ROUTES = Object.freeze({
    HOME: "/",
    ANNOUNCEMENTS: "/Announcements",
    BIRTHDAYS: "/Birthdays",
    EVENTS: "/Events",
    ORG_CHART: "/OrgChart",
    DIRECTORY: "/Directory",
    TALENT_DEVELOPMENT: "/TalentDevelopment",

    // HR Services group
    ONBOARDING: "/HRServices/Onboarding",
    ALL_REQUESTS: "/HRServices/AllRequests",
    ROOM_BOOKING: "/HRServices/RoomBooking",
    POLICIES: "/HRServices/Policies",

    // Independent menus
    FORMS: "/Forms",
    CODE_OF_CONDUCT: "/CodeOfConduct",
    CAREERS: "/Careers",
    OUR_LEADERS: "/OurLeaders",

    // Design System & Component Library
    DESIGN_SYSTEM: "/DesignSystem",
    COMPONENTS: "/Components",

    // Admin Portal
    ADMIN: "/Admin",
    ADMIN_HERO_BANNER: "/Admin/HeroBanner",
    ADMIN_EVENTS: "/Admin/Events",
    ADMIN_ANNOUNCEMENTS: "/Admin/Announcements",
    ADMIN_DIRECTORY: "/Admin/Directory",
    ADMIN_BIRTHDAYS: "/Admin/Birthdays",
    ADMIN_POLICIES: "/Admin/Policies",
    ADMIN_FORMS: "/Admin/Forms",
    ADMIN_ROOM_BOOKING: "/Admin/RoomBooking",

    PROFILE: "/Profile",
    LOGIN: "/Login",
});