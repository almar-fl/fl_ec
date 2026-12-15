/**
 * AnnouncementsSection.jsx
 * ---------------------------------------------------------------
 * PURPOSE: Announcement cards: photo on the left, then dot + date,
 * title and a 2-line body. On phones the photo goes on top.
 *
 * PROPS: items (from getHomeAnnouncements: id, title, body, imageUrl,
 *        isRead, publishedAt)
 *
 * ANIMATIONS
 *  - Unread dot      -> pings (green ripple); read dot is grey and still
 *  - Cards, View all -> slide on hover
 *
 * TO CHANGE X, EDIT Y
 *  - Photo size      -> "sm:h-[10.45rem] sm:w-[12.8rem]" on the <img>
 *  - Body lines      -> "line-clamp-2"
 *  - Card destination-> the `to` on the Card
 * ---------------------------------------------------------------
 */
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Megaphone } from "lucide-react";
import { Card, SectionHeader } from "@/components";
import { getTone } from "../config/tones";
import { formatRelativeDateMonthFirst } from "@/utils/date";
import { ROUTES } from "@/constants/routes";

/** URL of one announcement's detail page, e.g. /Announcements/1 */
const getDetailPath = (id) => `${ROUTES.ANNOUNCEMENTS}/${id}`;

/** Green dot that pings while the announcement is unread. */
function ReadDot({ isRead }) {
    const brand = getTone("brand").main;
    if (isRead) {
        return <span aria-label="Read" className="size-2.5 shrink-0 rounded-full bg-slate-200" />;
    }
    return (
        <span aria-label="Unread" className="relative flex size-2.5 shrink-0">
            <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ background: brand }}
            />
            <span className="relative inline-flex size-2.5 rounded-full" style={{ background: brand }} />
        </span>
    );
}

export default function AnnouncementsSection({ items = [] }) {
    return (
        <section aria-label="Announcements" className="flex min-w-0 flex-col gap-5">
            <SectionHeader
                icon={Megaphone}
                color={getTone("brand").main}
                title="Announcements"
                action={
                    <Link
                        to={ROUTES.ANNOUNCEMENTS}
                        className="clickable-slide inline-flex items-center gap-1.5 text-sm font-bold"
                        style={{ color: getTone("emerald").main }}
                    >
                        <span aria-hidden="true">👻</span> View all <ArrowRight className="size-4" />
                    </Link>
                }
            />

            <div className="flex flex-1 flex-col gap-4">
                {items.length === 0 && (
                    <Card className="text-center text-slate-400">No announcements yet.</Card>
                )}

                {items.map((item) => (
                    <Card
                        key={item.id}
                        as={Link}
                        to={getDetailPath(item.id)}
                        hover="slide"
                        className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center"
                    >
                        {item.imageUrl && (
                            <img
                                src={item.imageUrl}
                                alt=""
                                loading="lazy"
                                className="h-44 w-full shrink-0 rounded-2xl object-cover sm:h-[10.45rem] sm:w-[12.8rem]"
                            />
                        )}

                        <div className="min-w-0 flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                                <ReadDot isRead={item.isRead} />
                                <span className="text-sm text-slate-400">
                                    {formatRelativeDateMonthFirst(item.publishedAt)}
                                </span>
                                <ChevronRight className="ml-auto size-4 text-slate-300" aria-hidden="true" />
                            </div>

                            <h3 className="text-base font-bold leading-snug text-slate-900">{item.title}</h3>
                            <p className="line-clamp-2 text-sm leading-relaxed text-slate-500 sm:text-base">
                                {item.body}
                            </p>
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    );
}