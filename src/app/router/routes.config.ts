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

const ROUTE_LIST = [
    { path: ROUTES.HOME, title: "Home", component: HomePage },
    { path: ROUTES.ANNOUNCEMENTS, title: "Announcements", component: AnnouncementsPage },
    { path: "/Announcements/:id", title: "Announcement", component: AnnouncementDetailPage },
    { path: ROUTES.BIRTHDAYS, title: "Birthdays", component: BirthdaysPage },

    // Ready HR & company pages
    { path: ROUTES.ROOM_BOOKING, title: "Room Booking", component: RoomBookings },
    { path: ROUTES.POLICIES, title: "Policies", component: PoliciesPage },
    { path: ROUTES.FORMS, title: "Forms", component: FormsPage },
    { path: ROUTES.CAREERS, title: "Careers", component: CareersPage },
    { path: ROUTES.OUR_LEADERS, title: "Organization", component: LeadersPage },

    // Profile
    { path: ROUTES.PROFILE, title: "Profile", component: ProfilePage },
];

export const APP_ROUTES = ROUTE_LIST.map((route) => ({
    ...route,
    hideFooter: false,
}));
