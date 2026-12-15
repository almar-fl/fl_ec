import { useState } from "react";
import { Calendar, Check, Clock, Trash2, Users, X } from "lucide-react";
import { useBookings } from "@/contexts/BookingContext";
import { ECButton, ECCard, ECStatusBadge, ECTabs } from "@/components/ec";

export default function AdminRoomBookingPage() {
    const { bookings, rooms, approveBooking, rejectBooking, deleteBooking } = useBookings();
    const [filter, setFilter] = useState("all");

    const filtered = bookings.filter((b) => (filter === "all" ? true : b.status === filter));
    const countBy = (st) => bookings.filter((b) => b.status === st).length;

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-black tracking-tight text-slate-900">
                        Room Booking Approvals
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Review, approve, or reject employee meeting room reservation requests.
                    </p>
                </div>

                <ECTabs
                    value={filter}
                    onChange={setFilter}
                    variant="segmented"
                    items={[
                        { value: "all", label: "All", count: bookings.length },
                        { value: "pending", label: "Pending", count: countBy("pending") },
                        { value: "approved", label: "Approved", count: countBy("approved") },
                        { value: "rejected", label: "Rejected", count: countBy("rejected") },
                    ]}
                />
            </div>

            <div className="space-y-3">
                {filtered.map((booking) => {
                    const room = rooms.find((r) => r.id === booking.roomId);
                    return (
                        <ECCard key={booking.id} padding="sm" className="flex flex-col gap-4 sm:flex-row sm:items-center">
                            <div
                                className="h-2 w-full rounded-full sm:h-16 sm:w-1.5 shrink-0"
                                style={{ background: room?.color || "#059669" }}
                            />
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="font-bold text-slate-900">{booking.title}</h3>
                                    <ECStatusBadge status={booking.status} />
                                </div>
                                <div className="mt-1 text-xs font-semibold" style={{ color: room?.color || "#059669" }}>
                                    {room?.name || booking.roomId} · Requested by {booking.employeeName} ({booking.department})
                                </div>
                                <div className="mt-1.5 flex flex-wrap gap-3 text-xs text-slate-500">
                                    <span className="inline-flex items-center gap-1">
                                        <Calendar size={12} /> {booking.date}
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                        <Clock size={12} /> {booking.startTime} – {booking.endTime}
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                        <Users size={12} /> {booking.attendees} attendees
                                    </span>
                                </div>
                                {booking.notes && (
                                    <p className="mt-1.5 text-xs italic text-slate-400">"{booking.notes}"</p>
                                )}
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                                {booking.status === "pending" && (
                                    <>
                                        <ECButton
                                            size="sm"
                                            icon={<Check size={14} />}
                                            onClick={() => approveBooking(booking.id, "Admin")}
                                        >
                                            Approve
                                        </ECButton>
                                        <ECButton
                                            size="sm"
                                            variant="dangerSoft"
                                            icon={<X size={14} />}
                                            onClick={() =>
                                                rejectBooking(booking.id, "Unavailable at requested time.")
                                            }
                                        >
                                            Reject
                                        </ECButton>
                                    </>
                                )}
                                <button
                                    type="button"
                                    onClick={() => deleteBooking(booking.id)}
                                    aria-label="Delete booking"
                                    className="rounded-xl bg-gray-100 p-2 text-gray-500 hover:bg-red-50 hover:text-red-500"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </ECCard>
                    );
                })}
            </div>
        </div>
    );
}
