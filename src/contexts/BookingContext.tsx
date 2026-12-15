/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

export const CHECK_IN_WINDOW_MINUTES = 15;

export const ROOMS = [
    {
        id: "r1",
        name: "Pine Boardroom",
        capacity: 18,
        location: "Building A",
        floor: "Floor 4",
        amenities: ["Projector", "Video Conf", "Whiteboard", "Catering Ready"],
        color: "#059669",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=300&fit=crop&auto=format",
    },
    {
        id: "r2",
        name: "Cedar Meeting Room",
        capacity: 10,
        location: "Building A",
        floor: "Floor 3",
        amenities: ["TV Screen", "Video Conf", "Whiteboard"],
        color: "#3B82F6",
        image: "https://images.unsplash.com/photo-1606744888344-493238951221?w=600&h=300&fit=crop&auto=format",
    },
    {
        id: "r3",
        name: "Birch Huddle Space",
        capacity: 6,
        location: "Building B",
        floor: "Floor 2",
        amenities: ["TV Screen", "Whiteboard"],
        color: "#F59E0B",
        image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=600&h=300&fit=crop&auto=format",
    },
    {
        id: "r4",
        name: "Maple Conference Suite",
        capacity: 30,
        location: "Building B",
        floor: "Floor 1",
        amenities: ["Dual Projectors", "Video Conf", "Whiteboard", "Catering Setup"],
        color: "#8B5CF6",
        image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=600&h=300&fit=crop&auto=format",
    },
    {
        id: "r5",
        name: "Willow Focus Room",
        capacity: 4,
        location: "Building A",
        floor: "Floor 2",
        amenities: ["TV Screen"],
        color: "#EC4899",
        image: "https://images.unsplash.com/photo-1600508774634-4e11d34730e2?w=600&h=300&fit=crop&auto=format",
    },
    {
        id: "r6",
        name: "Oak Training Center",
        capacity: 50,
        location: "Building C",
        floor: "Floor 1",
        amenities: ["Projector", "Multiple Screens", "Video Conf", "Whiteboard", "PA System"],
        color: "#F97316",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=300&fit=crop&auto=format",
    },
];

export function getBookingStart(booking) {
    return new Date(`${booking.date}T${booking.startTime}:00`);
}

export function getCheckInDeadline(booking) {
    const start = getBookingStart(booking);
    start.setMinutes(start.getMinutes() + CHECK_IN_WINDOW_MINUTES);
    return start;
}

export function getCheckInSecondsLeft(booking) {
    return Math.floor((getCheckInDeadline(booking).getTime() - Date.now()) / 1000);
}

export function isWithinCheckInWindow(booking) {
    const now = Date.now();
    return now >= getBookingStart(booking).getTime() && now < getCheckInDeadline(booking).getTime();
}

export function isCheckInExpired(booking) {
    return Date.now() >= getCheckInDeadline(booking).getTime();
}

const today = new Date();
const toIsoDate = (d) => d.toISOString().slice(0, 10);
const addDays = (d, days) => {
    const next = new Date(d);
    next.setDate(next.getDate() + days);
    return next;
};
const formatTime = (h, m) => `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

const demoStart = new Date(today);
demoStart.setMinutes(demoStart.getMinutes() - 2, 0, 0);
const demoEnd = new Date(demoStart);
demoEnd.setHours(demoEnd.getHours() + 1);

const INITIAL_BOOKINGS = [
    {
        id: "b-demo-checkin",
        roomId: "r2",
        employeeName: "You (Demo)",
        employeeEmail: "demo@alexcy.com",
        department: "Engineering",
        title: "Live Check-In Demo — Active Now",
        date: toIsoDate(today),
        startTime: formatTime(demoStart.getHours(), demoStart.getMinutes()),
        endTime: formatTime(demoEnd.getHours(), demoEnd.getMinutes()),
        attendees: 5,
        notes: "This booking started 2 minutes ago — check in before the 15-min window closes!",
        status: "approved",
        submittedAt: new Date().toISOString(),
        approvedBy: "Admin",
        approvedAt: new Date().toISOString(),
    },
    {
        id: "b1",
        roomId: "r1",
        employeeName: "Sarah Johnson",
        employeeEmail: "sarah.johnson@alexcy.com",
        department: "Marketing",
        title: "Q3 Marketing Strategy Review",
        date: toIsoDate(addDays(today, 1)),
        startTime: "09:00",
        endTime: "11:00",
        attendees: 12,
        notes: "Please set up the projector 15 min before.",
        status: "approved",
        submittedAt: new Date().toISOString(),
        approvedBy: "Admin",
        approvedAt: new Date().toISOString(),
    },
    {
        id: "b2",
        roomId: "r2",
        employeeName: "James Reyes",
        employeeEmail: "james.reyes@alexcy.com",
        department: "Engineering",
        title: "Sprint Planning — Q3 Cycle 4",
        date: toIsoDate(addDays(today, 1)),
        startTime: "14:00",
        endTime: "15:30",
        attendees: 8,
        notes: "",
        status: "approved",
        submittedAt: new Date().toISOString(),
        approvedBy: "Admin",
        approvedAt: new Date().toISOString(),
    },
    {
        id: "b3",
        roomId: "r4",
        employeeName: "Rachel Kim",
        employeeEmail: "rachel.kim@forestlake.com",
        department: "HR",
        title: "New Employee Onboarding — Batch 7",
        date: toIsoDate(addDays(today, 3)),
        startTime: "09:00",
        endTime: "17:00",
        attendees: 22,
        notes: "Will need catering setup for lunch.",
        status: "pending",
        submittedAt: new Date().toISOString(),
    },
    {
        id: "b4",
        roomId: "r3",
        employeeName: "Mark Torres",
        employeeEmail: "mark.torres@lpft.com",
        department: "Operations",
        title: "Vendor Review Meeting",
        date: toIsoDate(addDays(today, 2)),
        startTime: "10:00",
        endTime: "11:00",
        attendees: 4,
        notes: "",
        status: "pending",
        submittedAt: new Date().toISOString(),
    },
    {
        id: "b5",
        roomId: "r6",
        employeeName: "Emily Tan",
        employeeEmail: "emily.tan@alexcy.com",
        department: "L&D",
        title: "Annual Compliance Training",
        date: toIsoDate(addDays(today, 5)),
        startTime: "08:30",
        endTime: "12:00",
        attendees: 45,
        notes: "All employees from floors 1-3 must attend.",
        status: "approved",
        submittedAt: new Date().toISOString(),
        approvedBy: "Admin",
        approvedAt: new Date().toISOString(),
    },
    {
        id: "b6",
        roomId: "r5",
        employeeName: "Kevin Park",
        employeeEmail: "kevin.park@alexcy.com",
        department: "Finance",
        title: "Budget Sync",
        date: toIsoDate(today),
        startTime: "13:00",
        endTime: "14:00",
        attendees: 3,
        notes: "",
        status: "rejected",
        submittedAt: new Date().toISOString(),
        rejectedReason: "Room already reserved for maintenance.",
    },
    {
        id: "b7",
        roomId: "r1",
        employeeName: "Lisa Chen",
        employeeEmail: "lisa.chen@forestlake.com",
        department: "Legal",
        title: "Contract Review — Series B",
        date: toIsoDate(addDays(today, 7)),
        startTime: "15:00",
        endTime: "17:00",
        attendees: 6,
        notes: "Confidential — external counsel will attend.",
        status: "pending",
        submittedAt: new Date().toISOString(),
    },
    {
        id: "b8",
        roomId: "r3",
        employeeName: "Tom Nguyen",
        employeeEmail: "tom.nguyen@alexcy.com",
        department: "Sales",
        title: "Client Prep Meeting",
        date: toIsoDate(today),
        startTime: formatTime(Math.max(0, demoStart.getHours() - 1), demoStart.getMinutes()),
        endTime: formatTime(demoStart.getHours(), demoStart.getMinutes()),
        attendees: 3,
        notes: "",
        status: "expired",
        submittedAt: new Date().toISOString(),
        approvedBy: "Admin",
        approvedAt: new Date().toISOString(),
    },
];

const BookingContext = createContext(null);

export function BookingProvider({ children }: any) {
    const [bookings, setBookings] = useState<any[]>(INITIAL_BOOKINGS);

    useEffect(() => {
        function expireOverdue() {
            setBookings((prev) =>
                prev.map((b) =>
                    b.status === "approved" && isCheckInExpired(b)
                        ? { ...b, status: "expired" }
                        : b
                )
            );
        }
        expireOverdue();
        const interval = setInterval(expireOverdue, 30000);
        return () => clearInterval(interval);
    }, []);

    function addBooking(booking) {
        setBookings((prev) => [
            { ...booking, id: `b${Date.now()}`, status: "pending", submittedAt: new Date().toISOString() },
            ...prev,
        ]);
    }

    function approveBooking(id, approvedBy = "Admin") {
        setBookings((prev) =>
            prev.map((b) =>
                b.id === id
                    ? { ...b, status: "approved", approvedBy, approvedAt: new Date().toISOString() }
                    : b
            )
        );
    }

    function rejectBooking(id, rejectedReason = "") {
        setBookings((prev) =>
            prev.map((b) =>
                b.id === id ? { ...b, status: "rejected", rejectedReason } : b
            )
        );
    }

    function deleteBooking(id) {
        setBookings((prev) => prev.filter((b) => b.id !== id));
    }

    function checkIn(id) {
        setBookings((prev) =>
            prev.map((b) =>
                b.id === id
                    ? { ...b, status: "checked-in", checkedInAt: new Date().toISOString() }
                    : b
            )
        );
    }

    return (
        <BookingContext.Provider
            value={{
                rooms: ROOMS,
                bookings,
                addBooking,
                approveBooking,
                rejectBooking,
                deleteBooking,
                checkIn,
            }}
        >
            {children}
        </BookingContext.Provider>
    );
}

export function useBookings() {
    const ctx = useContext(BookingContext);
    if (!ctx) throw new Error("useBookings must be used inside BookingProvider");
    return ctx;
}
