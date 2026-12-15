/**
 * date.js
 * ---------------------------------------------------------------
 * PURPOSE: Date helpers that always use the app's timezone and locale
 * from config/app.config.js (Asia/Manila, en-PH).
 *
 * TO CHANGE X, EDIT Y
 *  - Timezone / locale -> APP_CONFIG in config/app.config.js
 *  - Date look         -> the Intl options in each function
 * ---------------------------------------------------------------
 */
import { APP_CONFIG } from "@/config/app.config";

const { timezone, locale } = APP_CONFIG;

// "2026-10-14" for a date, as seen in the app timezone
const dayKey = (date) => new Intl.DateTimeFormat("en-CA", { timeZone: timezone }).format(date);

// Whole-day number, so two dates can be compared by calendar day
const dayNumber = (date) => {
    const [y, m, d] = dayKey(date).split("-").map(Number);
    return Date.UTC(y, m - 1, d) / 86400000;
};

/** "Today", "Yesterday", otherwise "May 12". Accepts an ISO string or Date. */
export function formatRelativeDate(value, now = new Date()) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    const diff = dayNumber(now) - dayNumber(date);
    if (diff === 0) return "Today";
    if (diff === 1) return "Yesterday";
    return new Intl.DateTimeFormat(locale, { timeZone: timezone, month: "short", day: "numeric" }).format(date);
}

/** "Aug 4, 2026" */
export function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat(locale, {
        timeZone: timezone, month: "short", day: "numeric", year: "numeric",
    }).format(date);
}

/** "October" (the current month in the app timezone) */
export function currentMonthName(now = new Date()) {
    return new Intl.DateTimeFormat(locale, { timeZone: timezone, month: "long" }).format(now);
}

/* ---------------------------------------------------------------
 * MONTH-FIRST DATES (added for the Announcements page)
 * en-PH prints "12 May"; these helpers always print "May 12".
 * Timezone and locale still come from APP_CONFIG.
 * To change the order or look -> edit monthFirst() below.
 * --------------------------------------------------------------- */

/** "May 12" or "May 12, 2026", month first whatever the locale. */
function monthFirst(date, { withYear = false } = {}) {
    const parts = new Intl.DateTimeFormat(locale, {
        timeZone: timezone,
        month: "short",
        day: "numeric",
        year: "numeric",
    }).formatToParts(date);

    const get = (type) => parts.find((p) => p.type === type)?.value;
    const monthDay = `${get("month")} ${get("day")}`;
    return withYear ? `${monthDay}, ${get("year")}` : monthDay;
}

/** "Today", "Yesterday", otherwise "May 12" (month first). */
export function formatRelativeDateMonthFirst(value, now = new Date()) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    const diff = dayNumber(now) - dayNumber(date);
    if (diff === 0) return "Today";
    if (diff === 1) return "Yesterday";
    return monthFirst(date);
}

/** "Aug 4, 2026", month first whatever the locale. Returns "" for an invalid date. */
export function formatDateMonthFirst(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return monthFirst(date, { withYear: true });
}

/* ---------------------------------------------------------------
 * ROOM BOOKING HELPERS
 * Dates travel as "date keys" ("YYYY-MM-DD") and times as "HH:mm",
 * the same shape an API would send. Months are 0-11 (like JavaScript).
 *  - "Today" / "now" use the app timezone from APP_CONFIG.
 *  - Text format ("Monday, October 19, 2026") -> formatLongDate
 *  - Time format ("1:05 PM")                  -> formatTime
 * --------------------------------------------------------------- */

const pad = (n) => String(n).padStart(2, "0");

/** Date -> "2026-10-19", as seen in the app timezone (default: now). */
export const toDateKey = (date = new Date()) => dayKey(date);

/** (2026, 9, 19) -> "2026-10-19" */
export const makeDateKey = (year, month, day) => `${year}-${pad(month + 1)}-${pad(day)}`;

/** "2026-10-19" -> { year: 2026, month: 9, day: 19 } */
export function parseDateKey(key) {
    const [year, month, day] = key.split("-").map(Number);
    return { year, month: month - 1, day };
}

// Noon UTC of a date key: safe to format with timeZone "UTC" in any browser timezone
const dateKeyToDate = (key) => {
    const { year, month, day } = parseDateKey(key);
    return new Date(Date.UTC(year, month, day, 12));
};

/** Number of days in a month. */
export const daysInMonth = (year, month) => new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

/** Weekday of the 1st of the month (0 = Sunday). */
export const firstWeekdayOfMonth = (year, month) => new Date(Date.UTC(year, month, 1)).getUTCDay();

/** "2026-10-19" -> "Monday, October 19, 2026" (month first). */
export function formatLongDate(key) {
    const parts = new Intl.DateTimeFormat(locale, {
        timeZone: "UTC",
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    }).formatToParts(dateKeyToDate(key));
    const get = (type) => parts.find((p) => p.type === type)?.value;
    return `${get("weekday")}, ${get("month")} ${get("day")}, ${get("year")}`;
}

/** (2026, 9) -> "October 2026" */
export function formatMonthTitle(year, month) {
    const parts = new Intl.DateTimeFormat(locale, {
        timeZone: "UTC",
        month: "long",
        year: "numeric",
    }).formatToParts(new Date(Date.UTC(year, month, 1, 12)));
    const get = (type) => parts.find((p) => p.type === type)?.value;
    return `${get("month")} ${get("year")}`;
}

/** "13:05" -> "1:05 PM" */
export function formatTime(time) {
    const [hours, minutes] = time.split(":").map(Number);
    return `${hours % 12 || 12}:${pad(minutes)} ${hours >= 12 ? "PM" : "AM"}`;
}

/** Date -> "13:05", as seen in the app timezone (default: now). */
export function toTimeKey(date = new Date()) {
    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: timezone,
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
    }).formatToParts(date);
    const get = (type) => parts.find((p) => p.type === type)?.value ?? "00";
    return `${get("hour")}:${get("minute")}`;
}

/** "2026-10-19", 1 -> "2026-10-20" (works across months and years). */
export function addDaysToKey(key, amount) {
    const date = dateKeyToDate(key);
    date.setUTCDate(date.getUTCDate() + amount);
    return makeDateKey(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

/** "2026-10-19" -> "Mon, Oct 19, 2026" (month first). */
export function formatShortDate(key) {
    const parts = new Intl.DateTimeFormat(locale, {
        timeZone: "UTC",
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
    }).formatToParts(dateKeyToDate(key));
    const get = (type) => parts.find((p) => p.type === type)?.value;
    return `${get("weekday")}, ${get("month")} ${get("day")}, ${get("year")}`;
}

/**
 * Short "time ago" label for lists, e.g. "Just now", "2m ago", "3h ago",
 * "2d ago". Older than a week falls back to a formatted date (Philippine time).
 * Relative times don't depend on the timezone, only the fallback date does.
 */
export function formatTimeAgo(value, now = Date.now()) {
    const minutes = Math.floor((now - new Date(value).getTime()) / 60000);
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;

    return formatDate(value);
}

/* ---------------------------------------------------------------
 * BIRTHDAY HELPERS (Home page)
 * --------------------------------------------------------------- */

/** Current month as a number 1-12, in the app timezone. */
export function currentMonthNumber(now = new Date()) {
    return Number(dayKey(now).split("-")[1]);
}

/** "Oct 5" (month first) from an ISO date. Returns "" for an invalid date. */
export function formatMonthDay(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return monthFirst(date);
}

/** Whole years between an ISO date and now (e.g. years at the company). */
export function yearsSince(value, now = new Date()) {
    const start = new Date(value);
    if (Number.isNaN(start.getTime())) return 0;
    const [sy, sm, sd] = dayKey(start).split("-").map(Number);
    const [ny, nm, nd] = dayKey(now).split("-").map(Number);
    let years = ny - sy;
    if (nm < sm || (nm === sm && nd < sd)) years -= 1;
    return Math.max(years, 0);
}

/* ---------------------------------------------------------------
 * LONG MONTH-FIRST DATES (added for the Announcements pages)
 * "Today", "Yesterday", otherwise "October 16, 2026".
 * Timezone and locale still come from APP_CONFIG.
 * --------------------------------------------------------------- */
export function formatLongDateMonthFirst(value, now = new Date()) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";

    const diff = dayNumber(now) - dayNumber(date);
    if (diff === 0) return "Today";
    if (diff === 1) return "Yesterday";

    const parts = new Intl.DateTimeFormat(locale, {
        timeZone: timezone,
        month: "long",
        day: "numeric",
        year: "numeric",
    }).formatToParts(date);
    const get = (type) => parts.find((p) => p.type === type)?.value;
    return `${get("month")} ${get("day")}, ${get("year")}`;
}