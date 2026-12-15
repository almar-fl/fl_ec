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

    PROFILE: "/Profile",
    LOGIN: "/Login",
});