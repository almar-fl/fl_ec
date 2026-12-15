import { Link } from "react-router-dom";
import {
    ArrowUpRight,
    Cake,
    Calendar,
    CalendarCheck,
    FileText,
    Image,
    Megaphone,
    ScrollText,
    Users,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { useData } from "@/contexts/DataContext";
import { useBookings } from "@/contexts/BookingContext";
import { ECCard, ECStatCard, ECStatusBadge } from "@/components/ec";

const QUICK_LINKS = [
    { to: ROUTES.ADMIN_HERO_BANNER, title: "Hero Banner", desc: "Manage welcome slides & visuals", icon: Image, color: "#059669" },
    { to: ROUTES.ADMIN_ANNOUNCEMENTS, title: "Announcements", desc: "Publish company news & notices", icon: Megaphone, color: "#F59E0B" },
    { to: ROUTES.ADMIN_EVENTS, title: "Events", desc: "Schedule company-wide dates", icon: Calendar, color: "#3B82F6" },
    { to: ROUTES.ADMIN_ROOM_BOOKING, title: "Room Booking", desc: "Approve or reject room requests", icon: CalendarCheck, color: "#6366F1" },
    { to: ROUTES.ADMIN_DIRECTORY, title: "Employees", desc: "Update directory & departments", icon: Users, color: "#06B6D4" },
    { to: ROUTES.ADMIN_BIRTHDAYS, title: "Birthdays", desc: "Manage monthly celebrants", icon: Cake, color: "#EC4899" },
    { to: ROUTES.ADMIN_POLICIES, title: "Policies", desc: "Maintain HR & IT policy docs", icon: ScrollText, color: "#8B5CF6" },
    { to: ROUTES.ADMIN_FORMS, title: "Forms", desc: "Configure downloadable templates", icon: FileText, color: "#F97316" },
];

export default function AdminDashboardPage() {
    const { heroSlides, events, announcements } = useData();
    const { bookings, rooms } = useBookings();
    const pendingBookings = bookings.filter((b) => b.status === "pending");

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900">Admin Dashboard</h1>
                <p className="mt-1 text-sm text-slate-500">
                    Manage EmployeeConnect content, room approvals, and portal settings.
                </p>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <ECStatCard
                    icon={<Megaphone size={20} />}
                    value={announcements.length}
                    label="Announcements"
                    delta="Active posts"
                    tone="amber"
                />
                <ECStatCard
                    icon={<Calendar size={20} />}
                    value={events.length}
                    label="Scheduled Events"
                    delta="Company calendar"
                    tone="emerald"
                />
                <ECStatCard
                    icon={<CalendarCheck size={20} />}
                    value={pendingBookings.length}
                    label="Pending Bookings"
                    delta={`${rooms.length} rooms managed`}
                    tone="indigo"
                />
                <ECStatCard
                    icon={<Image size={20} />}
                    value={heroSlides.length}
                    label="Hero Slides"
                    delta="Homepage carousel"
                    tone="cyan"
                />
            </div>

            {/* Quick Management Grid */}
            <div>
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-400">
                    Content Modules
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {QUICK_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.to}
                                to={item.to}
                                className="card-grow flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
                            >
                                <div className="flex items-start justify-between">
                                    <div
                                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                                        style={{ background: `${item.color}18`, color: item.color }}
                                    >
                                        <Icon size={18} />
                                    </div>
                                    <ArrowUpRight size={16} className="text-gray-300" />
                                </div>
                                <div className="mt-4">
                                    <div className="font-bold text-slate-900">{item.title}</div>
                                    <div className="mt-0.5 text-xs text-slate-500">{item.desc}</div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Pending Room Bookings preview */}
            <ECCard>
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h2 className="text-base font-extrabold text-slate-900">Recent Room Booking Requests</h2>
                        <p className="text-xs text-slate-500">Latest activity across meeting spaces</p>
                    </div>
                    <Link
                        to={ROUTES.ADMIN_ROOM_BOOKING}
                        className="text-xs font-bold text-emerald-600 hover:underline"
                    >
                        Manage all →
                    </Link>
                </div>
                <div className="divide-y divide-gray-100">
                    {bookings.slice(0, 5).map((b) => {
                        const room = rooms.find((r) => r.id === b.roomId);
                        return (
                            <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                                <div className="min-w-0">
                                    <div className="font-bold text-sm text-slate-900">{b.title}</div>
                                    <div className="text-xs text-slate-500">
                                        {b.employeeName} · {room?.name || b.roomId} · {b.date} ({b.startTime}–{b.endTime})
                                    </div>
                                </div>
                                <ECStatusBadge status={b.status} />
                            </div>
                        );
                    })}
                </div>
            </ECCard>
        </div>
    );
}
