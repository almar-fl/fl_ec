/**
 * useHomeData.js
 * ---------------------------------------------------------------
 * PURPOSE: Single place where the Home page gets its data.
 *  - hero          -> services/hero.service.js
 *  - ideaBox texts -> src/data/home.data.json
 *  - announcements -> features/announcements/service/announcementsService.js
 *  - birthdays     -> services/birthdays.service.js (random pick once per visit)
 * ---------------------------------------------------------------
 */
import { useEffect, useState } from "react";
import { fetchLatestAnnouncements } from "@/features/announcements/services/announcementsService";
import { fetchHeroSlides } from "../services/hero.service";
import { getHomeCelebrants } from "@/features/birthdays/services/birthdays.service";

const HOME_ANNOUNCEMENT_LIMIT = 3;

export function useHomeData() {
    const [birthdays] = useState(() => getHomeCelebrants());
    const [announcements, setAnnouncements] = useState([]);
    const [hero, setHero] = useState([]);

    useEffect(() => {
        const controller = new AbortController();
        fetchLatestAnnouncements(HOME_ANNOUNCEMENT_LIMIT, controller.signal)
            .then((items) => {
                if (!controller.signal.aborted) setAnnouncements(items);
            })
            .catch((err) => {
                if (!controller.signal.aborted && err?.name !== "AbortError") {
                    console.error("Failed to load home announcements:", err);
                    setAnnouncements([]);
                }
            });
        fetchHeroSlides()
            .then((items) => {
                if (!controller.signal.aborted) setHero(items);
            })
            .catch(() => {
                if (!controller.signal.aborted) setHero([]);
            });
        return () => {
            controller.abort();
        };
    }, []);

    return { hero, announcements, birthdays };
}