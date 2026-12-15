import { lazy } from "react";
import { ROUTES } from "@/constants/routes";

/**
 * Route registry. This single list drives:
 *  1. the router (which component renders at which path)
 *  2. the page title (browser tab + headings, via useCurrentRoute)
 *  3. whether the footer is shown (hideFooter)
 *
 * Pages are lazy-loaded, so each one is only downloaded when first visited.
 * Pages we haven't built yet use PlaceholderPage (Coming Soon, no footer).
 * When you build a real page, create it under src/features/<feature>/pages/
 * and swap the component here.
 */
const HomePage = lazy(() => import("@/features/home/pages/HomePage"));
const Annoucements = lazy(() => import("@/features/announcements/pages/AnnouncementsPage"));
const BirthdaysPage = lazy(() => import("@/features/birthdays/pages/BirthdaysPage"));
const CareersPage = lazy(() => import("@/features/careers/pages/CareersPage"));
const LeadersPage = lazy(() => import("@/features/leaders/pages/LeadersPage"));
const FormsPage = lazy(() => import("@/features/forms/pages/FormsPage"));

const PoliciesPage = lazy(() => import("@/features/hr-services/pages/PoliciesPage"));
const RoomBookings = lazy(() => import("@/features/hr-services/pages/RoomBookingPage"));

const PlaceholderPage = lazy(() => import("@/pages/PlaceholderPage"));

const ROUTE_LIST = [
    { path: ROUTES.HOME, title: "Home", component: HomePage },
    { path: ROUTES.ANNOUNCEMENTS, title: "Announcements", component: Annoucements },
    {
        path: "/Announcements/:id",
        title: "Announcement",
        component: lazy(() => import("@/features/announcements/pages/AnnouncementDetailPage")),
    },
    { path: ROUTES.BIRTHDAYS, title: "Birthdays", component: BirthdaysPage },
    { path: ROUTES.TALENT_DEVELOPMENT, title: "Talent Development", component: PlaceholderPage },

    // HR Services
    { path: ROUTES.ONBOARDING, title: "Onboarding", component: PlaceholderPage },
    { path: ROUTES.ALL_REQUESTS, title: "All Requests", component: PlaceholderPage },
    { path: ROUTES.ROOM_BOOKING, title: "Room Booking", component: RoomBookings },
    { path: ROUTES.POLICIES, title: "Policies", component: PoliciesPage },

    { path: ROUTES.FORMS, title: "Forms", component: FormsPage },
    { path: ROUTES.CODE_OF_CONDUCT, title: "Code of Conduct", component: PlaceholderPage },
    { path: ROUTES.CAREERS, title: "Careers", component: CareersPage },
    { path: ROUTES.OUR_LEADERS, title: "Our Leaders", component: LeadersPage },

    //Profile
    { path: ROUTES.PROFILE, title: "Profile", component: PlaceholderPage },
];

// Every route that still uses PlaceholderPage hides the footer automatically.
export const APP_ROUTES = ROUTE_LIST.map((route) => ({
    ...route,
    hideFooter: route.component === PlaceholderPage,
}));