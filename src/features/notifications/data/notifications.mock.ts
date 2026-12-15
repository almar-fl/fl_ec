/**
 * MOCK notifications. Replace with an API call later (see useNotifications).
 * Shape: { id, type, title, message, createdAt (ISO string), read }
 */
const minutesAgo = (m) => new Date(Date.now() - m * 60_000).toISOString();

export const MOCK_NOTIFICATIONS = [
    {
        id: "n1",
        type: "announcement",
        title: "New Announcement",
        message: "Q3 all-hands meeting is scheduled for August 15.",
        createdAt: minutesAgo(2),
        read: false,
    },
    {
        id: "n2",
        type: "birthday",
        title: "Birthday Today! 🎂",
        message: "Sarah Johnson celebrates her birthday today. Send a wish!",
        createdAt: minutesAgo(15),
        read: false,
    },
    {
        id: "n3",
        type: "policy",
        title: "Policy Updated",
        message: "The remote work policy has been updated. Please review.",
        createdAt: minutesAgo(60),
        read: false,
    },
    {
        id: "n4",
        type: "request",
        title: "Request Approved",
        message: "Your leave request for October 28 has been approved.",
        createdAt: minutesAgo(120),
        read: false,
    },
    {
        id: "n5",
        type: "job",
        title: "New Job Opening",
        message: "Senior Software Engineer position is now open in Engineering.",
        createdAt: minutesAgo(180),
        read: true,
    },
    {
        id: "n6",
        type: "training",
        title: "Training Reminder",
        message: "Cybersecurity awareness training is due by end of month.",
        createdAt: minutesAgo(60 * 24),
        read: true,
    },
    {
        id: "n7",
        type: "event",
        title: "Calendar Event",
        message: "Company Foundation Day is coming up on August 22.",
        createdAt: minutesAgo(60 * 48),
        read: true,
    },
];