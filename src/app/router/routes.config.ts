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
const EventsPage = lazy(() => import("@/features/events/pages/EventsPage"));
const OrgChartPage = lazy(() => import("@/features/directory/pages/OrgChartPage"));
const CareersPage = lazy(() => import("@/features/careers/pages/CareersPage"));
const LeadersPage = lazy(() => import("@/features/leaders/pages/LeadersPage"));
const FormsPage = lazy(() => import("@/features/forms/pages/FormsPage"));
const ProfilePage = lazy(() => import("@/features/profile/pages/ProfilePage"));

const PoliciesPage = lazy(() => import("@/features/hr-services/pages/PoliciesPage"));
const RoomBookings = lazy(() => import("@/features/hr-services/pages/RoomBookingPage"));

const DesignSystemPage = lazy(() => import("@/features/design-system/pages/DesignSystemPage"));
const ComponentLibraryPage = lazy(() => import("@/features/design-system/pages/ComponentLibraryPage"));

const PlaceholderPage = lazy(() => import("@/pages/PlaceholderPage"));

// Admin pages
const AdminDashboardPage = lazy(() => import("@/features/admin/pages/AdminDashboardPage"));
const AdminHeroBannerPage = lazy(() => import("@/features/admin/pages/AdminHeroBannerPage"));
const AdminEventsPage = lazy(() => import("@/features/admin/pages/AdminEventsPage"));
const AdminAnnouncementsPage = lazy(() => import("@/features/admin/pages/AdminAnnouncementsPage"));
const AdminDirectoryPage = lazy(() => import("@/features/admin/pages/AdminDirectoryPage"));
const AdminBirthdaysPage = lazy(() => import("@/features/admin/pages/AdminBirthdaysPage"));
const AdminPoliciesPage = lazy(() => import("@/features/admin/pages/AdminPoliciesPage"));
const AdminFormsPage = lazy(() => import("@/features/admin/pages/AdminFormsPage"));
const AdminRoomBookingPage = lazy(() => import("@/features/admin/pages/AdminRoomBookingPage"));

const ROUTE_LIST = [
    { path: ROUTES.HOME, title: "Home", component: HomePage },
    { path: ROUTES.ANNOUNCEMENTS, title: "Announcements", component: AnnouncementsPage },
    { path: "/Announcements/:id", title: "Announcement", component: AnnouncementDetailPage },
    { path: ROUTES.BIRTHDAYS, title: "Birthdays", component: BirthdaysPage },
    { path: ROUTES.EVENTS, title: "Corporate Calendar", component: EventsPage },
    { path: ROUTES.ORG_CHART, title: "Org Chart & Directory", component: OrgChartPage },
    { path: ROUTES.DIRECTORY, title: "Employee Directory", component: OrgChartPage },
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

    // Design System & Component Library
    { path: ROUTES.DESIGN_SYSTEM, title: "Design System", component: DesignSystemPage },
    { path: ROUTES.COMPONENTS, title: "Component Library", component: ComponentLibraryPage },

    // Profile
    { path: ROUTES.PROFILE, title: "Profile", component: ProfilePage },
];

// Every route that still uses PlaceholderPage hides the footer automatically.
export const APP_ROUTES = ROUTE_LIST.map((route) => ({
    ...route,
    hideFooter: route.component === PlaceholderPage,
}));

export const ADMIN_ROUTES = [
    { index: true, path: ROUTES.ADMIN, title: "Admin Dashboard", component: AdminDashboardPage },
    { path: "HeroBanner", title: "Hero Banner", component: AdminHeroBannerPage },
    { path: "Events", title: "Events Manager", component: AdminEventsPage },
    { path: "Announcements", title: "Announcements Manager", component: AdminAnnouncementsPage },
    { path: "Directory", title: "Employee Directory", component: AdminDirectoryPage },
    { path: "Birthdays", title: "Birthdays Manager", component: AdminBirthdaysPage },
    { path: "Policies", title: "Policies Manager", component: AdminPoliciesPage },
    { path: "Forms", title: "Forms Manager", component: AdminFormsPage },
    { path: "RoomBooking", title: "Room Booking Approvals", component: AdminRoomBookingPage },
];
