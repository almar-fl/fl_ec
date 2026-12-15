import { useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Clock, MapPin, Users, X } from "lucide-react";
import { PageContainer } from "@/components";

const CALENDARS = [
    { id: "company", label: "Company Wide", color: "#10B981" },
    { id: "hr", label: "HR & People", color: "#3B82F6" },
];

const CALENDAR_EVENTS = [
    {
        id: 1,
        title: "Annual General Meeting 2026",
        calendar: "company",
        date: { year: 2026, month: 7, day: 15 },
        time: "9:00 AM – 12:00 PM",
        location: "Main Auditorium + Virtual",
        attendees: 320,
        emoji: "🏛️",
        description:
            "The AGM brings together all employees, stakeholders, and leadership to review the company's performance for the year, vote on key resolutions, and outline strategic goals for the next fiscal period.",
    },
    {
        id: 2,
        title: "Company Foundation Day",
        calendar: "company",
        date: { year: 2026, month: 7, day: 22 },
        time: "2:00 PM – 6:00 PM",
        location: "Rooftop Terrace & Gardens",
        attendees: 280,
        emoji: "🎊",
        description:
            "Celebrate the company's founding anniversary with your colleagues! Enjoy live entertainment, catered food, awards for long-service employees, and a special message from the CEO.",
    },
    {
        id: 3,
        title: "New Employee Onboarding",
        calendar: "hr",
        date: { year: 2026, month: 7, day: 10 },
        time: "9:00 AM – 5:00 PM",
        location: "Conference Room B",
        attendees: 24,
        emoji: "👋",
        description:
            "Full-day orientation for all Q3 new hires. Covers company culture, systems access, benefits enrollment, and team introductions. Lunch provided.",
    },
    {
        id: 4,
        title: "Open Enrollment – Benefits",
        calendar: "hr",
        date: { year: 2026, month: 7, day: 18 },
        time: "All Day",
        location: "HR Portal (Online)",
        attendees: 0,
        emoji: "📋",
        description:
            "The benefits open enrollment window opens today. Log in to the HR portal to review and update your health, dental, vision, and retirement selections.",
    },
    {
        id: 5,
        title: "Q3 Business Review",
        calendar: "company",
        date: { year: 2026, month: 7, day: 28 },
        time: "10:00 AM – 1:00 PM",
        location: "Executive Boardroom",
        attendees: 45,
        emoji: "📊",
        description:
            "Leadership presents Q3 performance results, highlights wins, and addresses challenges. Department heads will share updates and align on Q4 priorities.",
    },
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

function getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
    return new Date(year, month, 1).getDay();
}

export default function EventsPage() {
    const now = new Date();
    const [year, setYear] = useState(2026);
    const [month, setMonth] = useState(7); // August 2026 (where sample events live)
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [activeCalendars, setActiveCalendars] = useState(() => new Set(CALENDARS.map((c) => c.id)));

    const calMap = Object.fromEntries(CALENDARS.map((c) => [c.id, c]));

    const goPrevMonth = () => {
        if (month === 0) {
            setYear((y) => y - 1);
            setMonth(11);
        } else {
            setMonth((m) => m - 1);
        }
    };

    const goNextMonth = () => {
        if (month === 11) {
            setYear((y) => y + 1);
            setMonth(0);
        } else {
            setMonth((m) => m + 1);
        }
    };

    const toggleCalendar = (id) => {
        setActiveCalendars((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const filteredEvents = CALENDAR_EVENTS.filter((ev) => activeCalendars.has(ev.calendar));
    const monthEvents = filteredEvents.filter((ev) => ev.date.year === year && ev.date.month === month);
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

    const upcomingEvents = [...filteredEvents]
        .sort(
            (a, b) =>
                new Date(a.date.year, a.date.month, a.date.day).getTime() -
                new Date(b.date.year, b.date.month, b.date.day).getTime()
        )
        .slice(0, 5);

    return (
        <PageContainer>
            {/* Header */}
            <div className="flex items-center gap-4">
                <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white"
                    style={{ background: "linear-gradient(135deg, #10B981, #059669)" }}
                >
                    <Calendar size={24} />
                </div>
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">Corporate Calendar</h1>
                    <p className="mt-0.5 text-sm text-gray-500">Company-wide schedules and important dates</p>
                </div>
            </div>

            {/* Calendar + Sidebar */}
            <div className="flex flex-col gap-6 lg:flex-row">
                {/* Main Calendar */}
                <div className="flex-1 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
                    <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                        <button
                            type="button"
                            onClick={goPrevMonth}
                            aria-label="Previous month"
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
                        >
                            <ChevronLeft size={16} />
                        </button>
                        <h2 className="text-lg font-extrabold text-gray-900">
                            {MONTHS[month]} {year}
                        </h2>
                        <button
                            type="button"
                            onClick={goNextMonth}
                            aria-label="Next month"
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>

                    <div className="grid grid-cols-7 px-4 pb-1 pt-3">
                        {WEEKDAYS.map((day) => (
                            <div
                                key={day}
                                className="pb-1.5 text-center text-[0.72rem] font-bold uppercase tracking-wider text-gray-400"
                            >
                                {day}
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-7 gap-px bg-gray-100 px-4 pb-5">
                        {Array.from({ length: totalCells }).map((_, idx) => {
                            const dayNum = idx - firstDay + 1;
                            const isValid = dayNum >= 1 && dayNum <= daysInMonth;
                            const isToday =
                                isValid &&
                                dayNum === now.getDate() &&
                                month === now.getMonth() &&
                                year === now.getFullYear();
                            const dayEvents = isValid ? monthEvents.filter((ev) => ev.date.day === dayNum) : [];

                            return (
                                <div key={idx} className="flex min-h-[84px] flex-col bg-white p-1.5">
                                    {isValid && (
                                        <>
                                            <div
                                                className="mb-1 flex h-7 w-7 items-center justify-center self-end rounded-full text-xs"
                                                style={{
                                                    background: isToday ? "#10B981" : "transparent",
                                                    color: isToday ? "white" : "#374151",
                                                    fontWeight: isToday ? 800 : 500,
                                                }}
                                            >
                                                {dayNum}
                                            </div>
                                            <div className="flex flex-col gap-0.5">
                                                {dayEvents.slice(0, 2).map((ev) => {
                                                    const cal = calMap[ev.calendar];
                                                    return (
                                                        <button
                                                            key={ev.id}
                                                            type="button"
                                                            onClick={() => setSelectedEvent(ev)}
                                                            className="w-full truncate rounded-md px-1.5 py-0.5 text-left text-[0.65rem] font-semibold leading-snug transition-opacity hover:opacity-80"
                                                            style={{ background: `${cal.color}18`, color: cal.color }}
                                                        >
                                                            {ev.emoji} {ev.title}
                                                        </button>
                                                    );
                                                })}
                                                {dayEvents.length > 2 && (
                                                    <span className="pl-1 text-[0.6rem] text-gray-400">
                                                        +{dayEvents.length - 2} more
                                                    </span>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="flex flex-col gap-5 lg:w-72">
                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
                        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-700">
                            My Calendars
                        </h3>
                        <div className="space-y-2">
                            {CALENDARS.map((cal) => {
                                const enabled = activeCalendars.has(cal.id);
                                const count = CALENDAR_EVENTS.filter((ev) => ev.calendar === cal.id).length;
                                return (
                                    <button
                                        key={cal.id}
                                        type="button"
                                        onClick={() => toggleCalendar(cal.id)}
                                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors"
                                        style={{
                                            background: enabled ? `${cal.color}10` : "#F9FAFB",
                                            border: `1.5px solid ${enabled ? `${cal.color}40` : "transparent"}`,
                                        }}
                                    >
                                        <span
                                            className="h-3 w-3 shrink-0 rounded-full"
                                            style={{ background: enabled ? cal.color : "#D1D5DB" }}
                                        />
                                        <span
                                            className="flex-1 text-sm"
                                            style={{
                                                fontWeight: enabled ? 600 : 400,
                                                color: enabled ? "#111827" : "#6B7280",
                                            }}
                                        >
                                            {cal.label}
                                        </span>
                                        <span className="text-[0.7rem] text-gray-400">{count} events</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="flex-1 rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
                        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-700">Upcoming</h3>
                        {upcomingEvents.length === 0 ? (
                            <p className="pt-4 text-center text-sm text-gray-400">No upcoming events</p>
                        ) : (
                            <div className="space-y-3">
                                {upcomingEvents.map((ev) => {
                                    const cal = calMap[ev.calendar];
                                    return (
                                        <button
                                            key={ev.id}
                                            type="button"
                                            onClick={() => setSelectedEvent(ev)}
                                            className="clickable-slide flex w-full items-start gap-3 text-left"
                                        >
                                            <span
                                                className="mt-1 min-h-8 w-1 shrink-0 self-stretch rounded-full"
                                                style={{ background: cal.color }}
                                            />
                                            <div className="min-w-0 flex-1">
                                                <div className="text-sm font-semibold leading-snug text-gray-900">
                                                    {ev.emoji} {ev.title}
                                                </div>
                                                <div className="mt-0.5 text-xs text-gray-400">
                                                    {MONTHS[ev.date.month].slice(0, 3)} {ev.date.day} · {ev.time}
                                                </div>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Event Detail Modal */}
            {selectedEvent && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
                    onClick={() => setSelectedEvent(null)}
                >
                    <div
                        className="modal-pop relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-7"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div
                            className="absolute inset-x-0 top-0 h-1.5"
                            style={{ background: calMap[selectedEvent.calendar].color }}
                        />
                        <button
                            type="button"
                            onClick={() => setSelectedEvent(null)}
                            aria-label="Close"
                            className="absolute right-5 top-5 rounded-xl bg-gray-100 p-1.5 text-gray-500 hover:bg-gray-200"
                        >
                            <X size={14} />
                        </button>

                        <div className="mb-5 flex items-start gap-4">
                            <div
                                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl"
                                style={{ background: `${calMap[selectedEvent.calendar].color}18` }}
                            >
                                {selectedEvent.emoji}
                            </div>
                            <div>
                                <span
                                    className="rounded-full px-2 py-0.5 text-[0.72rem] font-bold text-white"
                                    style={{ background: calMap[selectedEvent.calendar].color }}
                                >
                                    {calMap[selectedEvent.calendar].label.toUpperCase()}
                                </span>
                                <h3 className="mt-1 text-lg font-extrabold leading-snug text-gray-900">
                                    {selectedEvent.title}
                                </h3>
                            </div>
                        </div>

                        <div className="mb-5 space-y-2.5 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                                <Calendar size={14} style={{ color: calMap[selectedEvent.calendar].color }} />
                                <span>
                                    {MONTHS[selectedEvent.date.month]} {selectedEvent.date.day},{" "}
                                    {selectedEvent.date.year}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={14} style={{ color: calMap[selectedEvent.calendar].color }} />
                                <span>{selectedEvent.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin size={14} style={{ color: calMap[selectedEvent.calendar].color }} />
                                <span>{selectedEvent.location}</span>
                            </div>
                            {selectedEvent.attendees > 0 && (
                                <div className="flex items-center gap-2">
                                    <Users size={14} style={{ color: calMap[selectedEvent.calendar].color }} />
                                    <span>{selectedEvent.attendees} attendees</span>
                                </div>
                            )}
                        </div>

                        <p className="text-sm leading-relaxed text-gray-600">{selectedEvent.description}</p>
                    </div>
                </div>
            )}
        </PageContainer>
    );
}
