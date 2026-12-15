import { useCallback, useMemo, useState } from "react";
import { MOCK_NOTIFICATIONS } from "../data/notifications.mock";

/**
 * Notification list and actions for the bell menu.
 * Currently local state over mock data. When the API exists, load the list
 * here and call the API inside these actions; NotificationMenu only depends
 * on the returned shape.
 *
 * @returns {{
 *   notifications: object[],
 *   unreadCount: number,
 *   markAsRead: (id: string) => void,
 *   markAllAsRead: () => void,
 *   remove: (id: string) => void
 * }}
 */
export function useNotifications() {
    const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

    const unreadCount = useMemo(
        () => notifications.filter((n) => !n.read).length,
        [notifications]
    );

    const markAsRead = useCallback(
        (id) =>
            setNotifications((prev) =>
                prev.map((n) => (n.id === id && !n.read ? { ...n, read: true } : n))
            ),
        []
    );

    const markAllAsRead = useCallback(
        () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true }))),
        []
    );

    const remove = useCallback(
        (id) => setNotifications((prev) => prev.filter((n) => n.id !== id)),
        []
    );

    return { notifications, unreadCount, markAsRead, markAllAsRead, remove };
}