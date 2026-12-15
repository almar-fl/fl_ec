/**
 * AnnouncementArticle.jsx
 * ----------------------------------------------------------------------------
 * The shared top part of every detail template (no card, it sits directly on
 * the page background): category, title, author row (department + date),
 * divider and hero image. The template body is passed as `children`.
 *
 * Hero image: announcement.heroUrl (from "heroImage" in the data), or the
 * list image (imageUrl) when there is no heroImage.
 *
 * To change the title size   -> edit the classes on the <h1>.
 * To change the hero shape   -> edit aspect-[3/2] on the <img>.
 * To change the gap under the hero -> edit `mt-10` on the children wrapper.
 * ----------------------------------------------------------------------------
 */

import { CalendarDays, User } from "lucide-react";
import { formatLongDateMonthFirst } from "@/utils/date";

const GREEN = "#059669";

export default function AnnouncementArticle({ announcement, children }) {
    const { title, heroUrl, imageUrl, publishedAt, department, categories = [] } = announcement;
    const hero = heroUrl ?? imageUrl;

    return (
        <article className="flex flex-col">
            {/* ===== Category ===== */}
            {categories.length > 0 && (
                <p className="text-[0.7rem] font-bold uppercase tracking-widest" style={{ color: GREEN }}>
                    {categories.join(" · ")}
                </p>
            )}

            {/* ===== Title ===== */}
            <h1
                className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
                style={{ color: "#0f172a" }}
            >
                {title}
            </h1>

            {/* ===== Author row: department + date ===== */}
            <div
                className="mt-6 flex items-center gap-3 pb-6"
                style={{ borderBottom: "1px solid rgba(4, 120, 87, 0.15)" }}
            >
                <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center justify-center rounded-full"
                    style={{ width: 50, height: 50, background: "#ecfdf5", color: GREEN }}
                >
                    <User size={18} />
                </div>
                <div className="min-w-0">
                    {department && (
                        <p className="text-sm font-bold" style={{ color: "#0f172a" }}>
                            {department}
                        </p>
                    )}
                    <p className="inline-flex items-center gap-1.5 text-xs" style={{ color: "#6b7280" }}>
                        <CalendarDays size={13} aria-hidden="true" />
                        {formatLongDateMonthFirst(publishedAt)}
                    </p>
                </div>
            </div>

            {/* ===== Hero image ===== */}
            {hero && (
                <img src={hero} alt="" className="mt-8 aspect-[3/2] w-full rounded-3xl object-cover" />
            )}

            {/* ===== Template body ===== */}
            <div className="mt-10">{children}</div>
        </article>
    );
}