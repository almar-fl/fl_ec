import { useState } from "react";
import { CalendarCheck, Component, Plus, Search, Sparkles } from "lucide-react";
import { PageContainer } from "@/components";
import {
    BOOKING_STATUSES,
    CONTENT_STATUSES,
    ECAlert,
    ECAvatar,
    ECAvatarGroup,
    ECBookingCard,
    ECButton,
    ECCard,
    ECCheckbox,
    ECDot,
    ECEmptyState,
    ECInput,
    ECListRow,
    ECQuickActionCard,
    ECRoomCard,
    ECSelect,
    ECStatCard,
    ECStatusBadge,
    ECSwitch,
    ECTabs,
    ECTag,
    ECText,
} from "@/components/ec";

export default function ComponentLibraryPage() {
    const [tab, setTab] = useState("overview");
    const [switchOn, setSwitchOn] = useState(true);
    const [checked, setChecked] = useState(true);
    const [showDismissible, setShowDismissible] = useState(true);
    const [selectedRoom, setSelectedRoom] = useState("pine");

    return (
        <PageContainer>
            <div className="flex items-center gap-4">
                <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white"
                    style={{ background: "linear-gradient(135deg, #3B82F6, #2563EB)" }}
                >
                    <Component size={24} />
                </div>
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">Component Library</h1>
                    <p className="mt-0.5 text-sm text-gray-500">
                        Interactive showcase of reusable EC* UI primitives synced from Figma
                    </p>
                </div>
            </div>

            {/* Buttons */}
            <ECCard>
                <ECText variant="h2" className="mb-4">Buttons</ECText>
                <div className="flex flex-wrap items-center gap-3">
                    <ECButton variant="primary" icon={<Plus size={15} />}>Primary</ECButton>
                    <ECButton variant="secondary">Secondary</ECButton>
                    <ECButton variant="outline">Outline</ECButton>
                    <ECButton variant="soft">Soft</ECButton>
                    <ECButton variant="danger">Danger</ECButton>
                    <ECButton variant="dangerSoft">Danger Soft</ECButton>
                    <ECButton variant="ghost">Ghost</ECButton>
                    <ECButton loading>Loading</ECButton>
                </div>
            </ECCard>

            {/* Status Badges & Tags */}
            <ECCard>
                <ECText variant="h2" className="mb-4">Badges, Tags & Dots</ECText>
                <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {BOOKING_STATUSES.map((st) => (
                            <ECStatusBadge key={st} status={st} />
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {CONTENT_STATUSES.map((st) => (
                            <ECStatusBadge key={st} status={st} />
                        ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <ECTag label="Company Wide" color="#10B981" />
                        <ECTag label="HR & People" color="#3B82F6" />
                        <ECTag label="Celebration" color="#EC4899" />
                        <ECDot tone="online" label="Online" />
                        <ECDot tone="new" label="New" />
                        <ECDot tone="unread" label="Unread" />
                    </div>
                </div>
            </ECCard>

            {/* Form Controls */}
            <ECCard>
                <ECText variant="h2" className="mb-4">Form Controls</ECText>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <ECInput label="Search Input" icon={<Search size={15} />} placeholder="Search employees..." />
                    <ECSelect
                        label="Department"
                        options={[
                            { value: "eng", label: "Engineering" },
                            { value: "hr", label: "Human Resources" },
                            { value: "fin", label: "Finance" },
                        ]}
                    />
                    <ECInput label="With Error" error="This field is required" defaultValue="" />
                    <div className="flex flex-col justify-center gap-3 pt-4">
                        <ECSwitch checked={switchOn} onChange={setSwitchOn} label="Email notifications" />
                        <ECCheckbox checked={checked} onChange={setChecked} label="Require admin approval" />
                    </div>
                </div>
            </ECCard>

            {/* Navigation & Avatars */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <ECCard>
                    <ECText variant="h2" className="mb-4">Tabs</ECText>
                    <div className="space-y-4">
                        <ECTabs
                            value={tab}
                            onChange={setTab}
                            items={[
                                { value: "overview", label: "Overview", count: 4 },
                                { value: "schedule", label: "Schedule", count: 12 },
                                { value: "settings", label: "Settings" },
                            ]}
                        />
                        <div>
                            <ECTabs
                                value={tab}
                                onChange={setTab}
                                variant="segmented"
                                items={[
                                    { value: "overview", label: "Overview" },
                                    { value: "schedule", label: "Schedule" },
                                    { value: "settings", label: "Settings" },
                                ]}
                            />
                        </div>
                    </div>
                </ECCard>

                <ECCard>
                    <ECText variant="h2" className="mb-4">Avatars</ECText>
                    <div className="flex flex-wrap items-center gap-4">
                        <ECAvatar initials="SJ" size="sm" />
                        <ECAvatar initials="JR" size="md" color="#6366F1" />
                        <ECAvatar initials="RK" size="lg" color="#EC4899" />
                        <ECAvatar initials="AD" size="xl" />
                        <ECAvatarGroup
                            max={3}
                            people={[
                                { initials: "SJ" },
                                { initials: "JR", color: "#6366F1" },
                                { initials: "RK", color: "#EC4899" },
                                { initials: "MT", color: "#F59E0B" },
                                { initials: "LC", color: "#06B6D4" },
                            ]}
                        />
                    </div>
                </ECCard>
            </div>

            {/* Alerts & Cards */}
            <ECCard>
                <ECText variant="h2" className="mb-4">Alerts</ECText>
                <div className="space-y-3">
                    <ECAlert tone="success" title="Booking Approved">
                        Your meeting room reservation has been confirmed.
                    </ECAlert>
                    <ECAlert tone="warning" title="Check-in Required">
                        You have 15 minutes from your booking start time to check in.
                    </ECAlert>
                    <ECAlert tone="danger" title="Booking Rejected">
                        Room already reserved for maintenance. Please select another time.
                    </ECAlert>
                    {showDismissible ? (
                        <ECAlert tone="info" title="Dismissible" onClose={() => setShowDismissible(false)}>
                            Your request will be reviewed by an admin. You&apos;ll be notified once processed.
                        </ECAlert>
                    ) : (
                        <ECButton size="sm" variant="secondary" onClick={() => setShowDismissible(true)}>
                            Restore dismissed alert
                        </ECButton>
                    )}
                </div>
            </ECCard>

            {/* Domain Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <ECStatCard icon={<CalendarCheck size={20} />} value="24" label="Active Bookings" delta="+12% this week" tone="emerald" />
                <ECQuickActionCard icon={<Sparkles size={18} />} title="Book a Room" description="Reserve conference spaces in seconds" onClick={() => {}} />
                <ECEmptyState emoji="📭" title="All Caught Up" description="No pending requests right now." />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <ECRoomCard
                    name="Pine Boardroom"
                    location="Building A · Floor 4"
                    capacity={18}
                    amenities={["Projector", "Video Conf", "Whiteboard"]}
                    selected={selectedRoom === "pine"}
                    onClick={() => setSelectedRoom("pine")}
                />
                <ECBookingCard
                    title="Q3 Marketing Strategy Review"
                    room="Pine Boardroom"
                    date="Aug 18, 2026"
                    time="09:00 – 11:00"
                    attendees={12}
                    status="approved"
                />
            </div>

            <ECCard>
                <ECText variant="h2" className="mb-3">List Rows</ECText>
                <ECListRow color="#059669" title="Pine Boardroom" subtitle="Building A · Floor 4 · cap. 18" trailing={<ECStatusBadge status="live" />} />
                <ECListRow color="#3B82F6" title="Cedar Meeting Room" subtitle="Building A · Floor 3 · cap. 10" trailing={<ECStatusBadge status="upcoming" />} />
                <ECListRow color="#F59E0B" title="Birch Huddle Space" subtitle="Building B · Floor 2 · cap. 6" trailing={<ECStatusBadge status="pending" />} />
            </ECCard>
        </PageContainer>
    );
}
