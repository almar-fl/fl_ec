/**
 * AnnouncementsPage.jsx
 * ----------------------------------------------------------------------------
 * Route: /announcements
 * Renders inside MainLayout's <Outlet /> (no sidebar/background/footer here).
 *
 * Layout: page header -> search -> list of cards.
 * When the search matches nothing, the reusable <EmptyState /> is shown.
 *
 * To change the header icon/colors -> edit the <PageHeader> props below.
 * To change the content width      -> edit `max-w-3xl` on the wrapper.
 * To change the empty-state text   -> edit the <EmptyState> props below.
 * To replace the ghost with your Figma asset -> swap <Ghost /> for an <img />.
 * ----------------------------------------------------------------------------
 */

import { Ghost, Megaphone } from "lucide-react";
import SearchInput from "@/components/forms/SearchInput";
import EmptyState from "@/components/feedback/EmptyState";
import PageHeader from "@/components/layout/PageHeader";
import AnnouncementCard from "../components/AnnouncementCard";
import { useAnnouncementFilters } from "../hooks/useAnnouncementFilters";
import { useAnnouncements } from "../hooks/useAnnouncements";

// Orange gradient [from, to] of the header icon box.
const HEADER_COLOR = ["#f59e0b", "#ea580c"];
// Color of the "Clear search" button in the empty state.
const EMPTY_ACTION_COLOR = "#f59e0b";

export default function AnnouncementsPage() {
    const { items, isLoading, error } = useAnnouncements();
    const { query, setQuery, filtered } = useAnnouncementFilters(items);

    const showEmpty = !isLoading && !error && filtered.length === 0;

    return (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
            <PageHeader
                title="Announcements"
                subtitle={`${items.length} ${items.length === 1 ? "announcement" : "announcements"}`}
                icon={Megaphone}
                color={HEADER_COLOR}
                iconSize={22}
                actions={
                    <Ghost
                        size={40}
                        className="hidden sm:block"
                        style={{ color: "#6ee7b7" }}
                        aria-hidden="true"
                    />
                }
            />

            <SearchInput value={query} onChange={setQuery} placeholder="Search announcements..." />

            {/* ---- List / states ---- */}
            {isLoading && <p style={{ color: "#6b7280" }}>Loading announcements…</p>}
            {error && <p style={{ color: "#e11d48" }}>{error}</p>}

            {showEmpty && (
                <EmptyState
                    icon="search"
                    title={
                        query.trim()
                            ? "No announcements match your search"
                            : "No announcements yet"
                    }
                    titleColor="#94a3b8"
                    action={
                        query.trim()
                            ? {
                                  label: "Clear search",
                                  onClick: () => setQuery(""),
                                  color: EMPTY_ACTION_COLOR,
                              }
                            : undefined
                    }
                />
            )}

            <div className="flex flex-col gap-5">
                {filtered.map((announcement) => (
                    <AnnouncementCard key={announcement.id} announcement={announcement} />
                ))}
            </div>
        </div>
    );
}