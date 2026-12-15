import { NavLink, Link } from "react-router-dom";
import {
    ArrowLeft,
    Cake,
    Calendar,
    CalendarCheck,
    Component,
    FileText,
    Image,
    LayoutGrid,
    Megaphone,
    Palette,
    ScrollText,
    Users,
    X,
} from "lucide-react";
import { Logo } from "@/components";
import { ROUTES } from "@/constants/routes";
import { useBookings } from "@/contexts/BookingContext";
import { cn } from "@/utils/cn";

const CONTENT_LINKS = [
    { to: ROUTES.ADMIN, label: "Dashboard", icon: LayoutGrid, end: true },
    { to: ROUTES.ADMIN_HERO_BANNER, label: "Hero Banner", icon: Image },
    { to: ROUTES.ADMIN_EVENTS, label: "Events", icon: Calendar },
    { to: ROUTES.ADMIN_ANNOUNCEMENTS, label: "Announcements", icon: Megaphone },
    { to: ROUTES.ADMIN_DIRECTORY, label: "Employees", icon: Users },
    { to: ROUTES.ADMIN_BIRTHDAYS, label: "Birthdays", icon: Cake },
    { to: ROUTES.ADMIN_POLICIES, label: "Policies", icon: ScrollText },
    { to: ROUTES.ADMIN_FORMS, label: "Forms", icon: FileText },
    { to: ROUTES.ADMIN_ROOM_BOOKING, label: "Room Booking", icon: CalendarCheck, showPending: true },
];

const RESOURCE_LINKS = [
    { to: ROUTES.DESIGN_SYSTEM, label: "Design System", icon: Palette },
    { to: ROUTES.COMPONENTS, label: "Component Library", icon: Component },
];

export default function AdminSideNav({ isOpen = false, onClose = () => {} }) {
    const { bookings } = useBookings();
    const pendingCount = bookings.filter((b) => b.status === "pending").length;

    return (
        <aside
            data-open={isOpen}
            className="sidebar-drawer fixed left-0 top-0 z-40 flex h-dvh w-(--sidebar-width) max-w-[85vw] flex-col border-r border-white/10 bg-[#0F172A] text-white"
        >
            {/* Header */}
            <div className="flex items-center justify-between px-6 pb-6 pt-7">
                <div>
                    <div className="mb-2 text-[0.65rem] font-bold tracking-[0.12em] text-white/35">
                        ADMIN PANEL
                    </div>
                    <div className="inline-block rounded-xl bg-white/95 px-2.5 py-1.5">
                        <Logo className="block h-8 w-auto object-contain" />
                    </div>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close admin menu"
                    className="rounded-lg bg-white/10 p-1.5 text-white/60 hover:bg-white/15 lg:hidden"
                >
                    <X size={16} />
                </button>
            </div>

            <div className="mx-6 mb-4 h-px bg-white/10" />

            {/* Navigation */}
            <nav className="scrollbar-hidden flex flex-1 flex-col gap-0.5 overflow-y-auto px-4 pb-4">
                <div className="mb-2 pl-2 text-[0.65rem] font-bold tracking-[0.1em] text-white/30">
                    CONTENT
                </div>
                {CONTENT_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            onClick={onClose}
                            className={({ isActive }) =>
                                cn(
                                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                                    isActive
                                        ? "bg-emerald-500/20 text-emerald-300"
                                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                                )
                            }
                        >
                            <Icon size={17} />
                            <span className="flex-1">{item.label}</span>
                            {item.showPending && pendingCount > 0 && (
                                <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[0.68rem] font-bold text-slate-950">
                                    {pendingCount}
                                </span>
                            )}
                        </NavLink>
                    );
                })}

                <div className="mb-2 mt-5 pl-2 text-[0.65rem] font-bold tracking-[0.1em] text-white/30">
                    RESOURCES
                </div>
                {RESOURCE_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.to}
                            to={item.to}
                            onClick={onClose}
                            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                        >
                            <Icon size={17} />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Footer back link */}
            <div className="border-t border-white/10 p-4">
                <Link
                    to={ROUTES.HOME}
                    className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/15"
                >
                    <ArrowLeft size={15} />
                    Back to Employee Portal
                </Link>
            </div>
        </aside>
    );
}
