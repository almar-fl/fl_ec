/**
 * AnnouncementCard.jsx
 * ----------------------------------------------------------------------------
 * One announcement in the list. The whole card is a link to its detail page
 * (/announcements/:id). Hover/press animation comes from `clickable-grow`.
 *
 * Image on the left (on top on phones), then dot + date, title and body.
 * The dot pulses while the announcement is unread (pulse-loop in theme.css).
 *
 * To change the image size  -> edit IMAGE_WIDTH / IMAGE_HEIGHT.
 * To change the dot colors  -> edit UNREAD_DOT_COLOR / READ_DOT_COLOR.
 * To change the date format -> edit formatLongDateMonthFirst in utils/date.js.
 * To change the animation   -> swap the `clickable-grow` class.
 * ----------------------------------------------------------------------------
 */

import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { formatLongDateMonthFirst } from "@/utils/date";

const IMAGE_WIDTH = 205;
const IMAGE_HEIGHT = 167;
const UNREAD_DOT_COLOR = "#10b981";
const READ_DOT_COLOR = "#e5e7eb";

export default function AnnouncementCard({ announcement }) {
    const { id, title, body, imageUrl, isRead, publishedAt } = announcement;

    return (
        <Link
            to={`/Announcements/${id}`}
            className="clickable-grow relative flex flex-col gap-5 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:p-6"
        >
            {/* ===== Image ===== */}
            {imageUrl && (
                <img
                    src={imageUrl}
                    alt=""
                    loading="lazy"
                    className="shrink-0 rounded-xl object-cover"
                    style={{ width: "100%", maxWidth: IMAGE_WIDTH, height: IMAGE_HEIGHT }}
                />
            )}

            {/* ===== Text (pr-6 leaves room for the chevron) ===== */}
            <div className="min-w-0 flex-1 pr-6">
                <div className="mb-1 flex items-center gap-2">
                    <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${isRead ? "" : "pulse-loop"}`}
                        style={{
                            background: isRead ? READ_DOT_COLOR : UNREAD_DOT_COLOR,
                            "--pulse-duration": "1.5s",
                            "--pulse-scale": 1.4,
                        }}
                        aria-label={isRead ? "Read" : "Unread"}
                    />
                    <span className="text-xs" style={{ color: "#9ca3af" }}>
                        {formatLongDateMonthFirst(publishedAt)}
                    </span>
                </div>

                <h2 className="mb-1 text-base font-bold break-words" style={{ color: "#0f172a" }}>
                    {title}
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>
                    {body}
                </p>
            </div>

            {/* ===== Chevron ===== */}
            <ChevronRight
                size={16}
                aria-hidden="true"
                className="absolute right-4 top-4 sm:right-6 sm:top-6"
                style={{ color: "#d1d5db" }}
            />
        </Link>
    );
}