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
        let active = true; // ignore results if the page was left
        fetchLatestAnnouncements(HOME_ANNOUNCEMENT_LIMIT)
            .then((items) => active && setAnnouncements(items))
            .catch(() => active && setAnnouncements([]));
        fetchHeroSlides()
            .then((items) => active && setHero(items))
            .catch(() => active && setHero([]));
        return () => {
            active = false;
        };
    }, []);

    return { hero, announcements, birthdays };
}