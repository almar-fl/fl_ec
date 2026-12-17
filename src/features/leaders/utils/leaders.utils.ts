/*
 * leaders.utils.js
 * ------------------------------------------------------------------
 * Small helpers shared by the Our Leaders components.
 *
 * PHOTOS live in src/assets/features/leaders/. Vite only bundles images
 * it can see, so they are collected below with import.meta.glob and
 * looked up by FILE NAME (the "photo" value in leaders.data.json).
 *
 * To change the photo folder -> edit the glob pattern in PHOTOS below.
 * To change the fallback color for unknown departments -> edit
 *   getLeaderAccent (it uses NEUTRAL_ACCENT from leaders.config.js).
 * ------------------------------------------------------------------
 */

import { DEPARTMENTS, NEUTRAL_ACCENT } from "../config/leaders.config";

/* ---------- Photos ---------- */

/* Every image in the folder, loaded once: { "<path>": "<final url>" } */
const PHOTO_MODULES = import.meta.glob(
    "@/assets/features/leaders/*.{jpg,jpeg,png,webp}",
    { eager: true, import: "default" },
);

/* Re-keyed by file name only: { "margaret-chen.jpg": "<final url>" } */
const PHOTOS = Object.fromEntries(
    Object.entries(PHOTO_MODULES).map(([path, url]) => [path.split("/").pop(), url]),
);

/* URL or local file name -> image URL, or null (the avatar then shows initials) */
export function getLeaderPhoto(fileName) {
    if (!fileName) return null;
    if (/^(https?:\/\/|data:|blob:|\/)/i.test(fileName)) {
        return fileName;
    }
    const url = PHOTOS[fileName];
    if (!url && import.meta.env.DEV) {
        console.warn(
            `[Leaders] Photo "${fileName}" not found in src/assets/features/leaders/. Check the file name in leaders.data.json.`,
        );
    }
    return url ?? null;
}

/* ---------- Colors ---------- */

/* Color set of a leader (from their department) */
export function getLeaderAccent(leader) {
    return DEPARTMENTS[leader.department] ?? NEUTRAL_ACCENT;
}

/* ---------- Text ---------- */

/* "1 leader" / "3 leaders" */
export function pluralize(count, word) {
    return `${count} ${word}${count === 1 ? "" : "s"}`;
}