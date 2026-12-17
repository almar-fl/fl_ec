/**
 * HomePage.jsx
 * ---------------------------------------------------------------
 * PURPOSE: The dashboard at "/". Renders inside MainLayout's <Outlet />
 * (no sidebar, background, padding or footer of its own).
 *
 * LAYOUT (two equal-height columns from lg = 1024px)
 *   Greeting + Hero
 *   [ Announcements | Birthdays ]
 *
 * TO CHANGE X, EDIT Y
 *  - Greeting-to-carousel gap -> "space-y-3"
 *  - Column split             -> "lg:grid-cols-2"
 *  - Company name             -> user.companyName / user.company, else APP_CONFIG.company
 * ---------------------------------------------------------------
 */
import { PageContainer } from "@/components";
import { APP_CONFIG } from "@/config/app.config";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useHomeData } from "../hooks/useHomeData";
import HeroCarousel from "../components/HeroCarousel";
import AnnouncementsSection from "../components/AnnouncementsSection";
import BirthdaysSection from "../components/BirthdaysSection";

const MAX_FULL_GIVEN_NAME_LENGTH = 6;

export default function HomePage() {
    const { user } = useAuth();
    const data = useHomeData();

    const givenName = user?.firstName?.trim() || "";
    const firstName =
        givenName && givenName.length <= MAX_FULL_GIVEN_NAME_LENGTH
            ? givenName
            : givenName.split(" ")[0] || user?.name?.trim().split(" ")[0] || "there";
    const company =
        [user?.companyName, user?.company].find((v) => typeof v === "string" && v) ??
        APP_CONFIG.company;

    return (
        <PageContainer>
            {/* ---------- Greeting + Hero ---------- */}
            <div className="space-y-3">
                <header>
                    <h1 className="text-[1.625rem] font-bold leading-tight text-slate-900">
                        Hi, {firstName}! 👋
                    </h1>
                    <p className="text-slate-500">Here's what's happening at {company} today.</p>
                </header>

                <HeroCarousel slides={data.hero} />
            </div>

            {/* ---------- Announcements + Birthdays (1.3fr / 0.7fr Figma split) ---------- */}
            <div className="grid grid-cols-1 items-stretch gap-5 md:gap-7 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
                <AnnouncementsSection items={data.announcements} />
                <BirthdaysSection people={data.birthdays} />
            </div>
        </PageContainer>
    );
}