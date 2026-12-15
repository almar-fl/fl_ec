/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const INITIAL_HERO_SLIDES = [
    {
        id: "slide-welcome",
        emoji: "",
        label: "",
        title: "Welcome to",
        titleBold: "Employee Connect.",
        body: "Your people, resources, and updates — all in one place.",
        gradient: "#0c3328",
        active: true,
        image: "",
    },
];

const INITIAL_EVENTS = [
    {
        id: 1,
        title: "Summer Kickoff Party",
        date: "Jun 20",
        time: "3:00 PM",
        location: "Rooftop Terrace",
        description: "Celebrate the start of summer with your colleagues! Food, games, and live music.",
        tag: "Social",
        color: "#10B981",
        emoji: "🎉",
    },
    {
        id: 2,
        title: "Q2 All Hands Meeting",
        date: "May 28",
        time: "10:00 AM",
        location: "Main Auditorium",
        description: "Q2 results, strategy updates, and a live Q&A with leadership.",
        tag: "Company",
        color: "#059669",
        emoji: "📊",
    },
    {
        id: 3,
        title: "Wellness Wednesday",
        date: "May 21",
        time: "12:00 PM",
        location: "Wellness Center",
        description: "A guided 30-minute mindfulness & stretching session open to all employees.",
        tag: "Wellness",
        color: "#10B981",
        emoji: "🧘",
    },
    {
        id: 4,
        title: "Team Building Day",
        date: "Jun 5",
        time: "9:00 AM",
        location: "City Park",
        description: "A full day of outdoor challenges and team activities. Lunch provided.",
        tag: "Team",
        color: "#F59E0B",
        emoji: "🏆",
    },
];

const INITIAL_ANNOUNCEMENTS = [
    {
        id: 1,
        title: "Q2 Town Hall — Friday June 6",
        summary: "Join us for our quarterly all-hands. Leadership will share Q2 results, team highlights, and answer your questions live.",
        author: "HR Team",
        date: "Jun 3, 2026",
        category: "Company",
        priority: "high",
    },
    {
        id: 2,
        title: "New Hybrid Work Policy",
        summary: "Starting July 1, all employees may work remotely up to 3 days per week. Please review the updated policy in the Policies section.",
        author: "HR Team",
        date: "May 30, 2026",
        category: "HR",
        priority: "medium",
    },
    {
        id: 3,
        title: "IT System Maintenance — June 8",
        summary: "Our servers will be undergoing scheduled maintenance on Sunday June 8 from 11 PM to 3 AM. Expect brief downtime.",
        author: "IT Team",
        date: "May 28, 2026",
        category: "IT",
        priority: "medium",
    },
    {
        id: 4,
        title: "New Coffee Machine in Break Room",
        summary: "We've upgraded the break room with a new espresso machine! It's now available for everyone to use.",
        author: "Facilities",
        date: "May 25, 2026",
        category: "General",
        priority: "low",
    },
];

const DataContext = createContext(null);

export function DataProvider({ children }) {
    const [heroSlides, setHeroSlides] = useState(INITIAL_HERO_SLIDES);
    const [events, setEvents] = useState(INITIAL_EVENTS);
    const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);

    const addHeroSlide = (slide) =>
        setHeroSlides((prev) => [...prev, { ...slide, id: `slide-${Date.now()}` }]);

    const updateHeroSlide = (updated) =>
        setHeroSlides((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));

    const deleteHeroSlide = (id) =>
        setHeroSlides((prev) => prev.filter((s) => s.id !== id));

    const reorderHeroSlides = (fromIdx, toIdx) => {
        setHeroSlides((prev) => {
            const next = [...prev];
            const [moved] = next.splice(fromIdx, 1);
            next.splice(toIdx, 0, moved);
            return next;
        });
    };

    const addEvent = (event) =>
        setEvents((prev) => {
            const nextId = prev.reduce((max, item) => Math.max(max, item.id), 0) + 1;
            return [...prev, { ...event, id: nextId }];
        });

    const updateEvent = (updated) =>
        setEvents((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));

    const deleteEvent = (id) =>
        setEvents((prev) => prev.filter((item) => item.id !== id));

    const addAnnouncement = (announcement) =>
        setAnnouncements((prev) => {
            const nextId = prev.reduce((max, item) => Math.max(max, item.id), 0) + 1;
            return [...prev, { ...announcement, id: nextId }];
        });

    const updateAnnouncement = (updated) =>
        setAnnouncements((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));

    const deleteAnnouncement = (id) =>
        setAnnouncements((prev) => prev.filter((item) => item.id !== id));

    return (
        <DataContext.Provider
            value={{
                heroSlides,
                setHeroSlides,
                addHeroSlide,
                updateHeroSlide,
                deleteHeroSlide,
                reorderHeroSlides,
                events,
                setEvents,
                addEvent,
                updateEvent,
                deleteEvent,
                announcements,
                setAnnouncements,
                addAnnouncement,
                updateAnnouncement,
                deleteAnnouncement,
            }}
        >
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const ctx = useContext(DataContext);
    if (!ctx) throw new Error("useData must be used within DataProvider");
    return ctx;
}
