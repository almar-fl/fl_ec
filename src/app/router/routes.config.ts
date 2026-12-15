import { lazy } from "react";
import { ROUTES } from "@/constants/routes";

/**
 * Route registry. This single list drives:
 *  1. the router (which component renders at which path)
 *  2. the page title (browser tab + headings, via useCurrentRoute)
 *  3. whether the footer is shown (hideFooter)
 */
const HomePage = lazy(() => import("@/features/home/pages/HomePage"));
const AnnouncementsPage = lazy(() => import("@/features/announcements/pages/AnnouncementsPage"));
const AnnouncementDetailPage = lazy(() => import("@/features/announcements/pages/AnnouncementDetailPage"));
const BirthdaysPage = lazy(() => import("@/features/birthdays/pages/BirthdaysPage"));
const CareersPage = lazy(() => import("@/features/careers/pages/CareersPage"));
const LeadersPage = lazy(() => import("@/features/leaders/pages/LeadersPage"));
const FormsPage = lazy(() => import("@/features/forms/pages/FormsPage"));
const ProfilePage = lazy(() => import("@/features/profile/pages/ProfilePage"));

const PoliciesPage = lazy(() => import("@/features/hr-services/pages/PoliciesPage"));
const RoomBookings = lazy(() => import("@/features/hr-services/pages/RoomBookingPage"));

const PlaceholderPage = lazy(() => import("@/pages/PlaceholderPage"));

const ROUTE_LIST = [
    { path: ROUTES.HOME, title: "Home", component: HomePage },
    { path: ROUTES.ANNOUNCEMENTS, title: "Announcements", component: AnnouncementsPage },
    { path: "/Announcements/:id", title: "Announcement", component: AnnouncementDetailPage },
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
    { path: ROUTES.OUR_LEADERS, title: "Organization", component: LeadersPage },

    // Profile
    { path: ROUTES.PROFILE, title: "Profile", component: ProfilePage },
];

// Every route that still uses PlaceholderPage hides the footer automatically.
export const APP_ROUTES = ROUTE_LIST.map((route) => ({
    ...route,
    hideFooter: route.component === PlaceholderPage,
}));
