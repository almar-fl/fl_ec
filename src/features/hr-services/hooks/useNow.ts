/**
 * useNow.js
 * ----------------------------------------------------------------------------
 * Returns the current Date and refreshes it every minute, so "Expired" and
 * "Available" update by themselves while the page stays open.
 * To change how often it refreshes, edit the intervalMs default.
 * ----------------------------------------------------------------------------
 */

import { useEffect, useState } from "react";

export default function useNow(intervalMs = 60000) {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), intervalMs);
        return () => clearInterval(id);
    }, [intervalMs]);

    return now;
}