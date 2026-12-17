/**
 * AnnouncementContent.jsx
 * ----------------------------------------------------------------------------
 * Building blocks for the announcement detail templates. Each block is a small
 * exported component; the "standard" template renders an array of them.
 *
 * BLOCK TYPES (used by the standard template's `content` array)
 *   heading    { text, align? }              green sub-heading ("center" optional)
 *   paragraph  { text }                      normal text
 *   callout    { title, text, icon? }        mint box. icon: "sparkles" | "map-pin"
 *   banner     { label, title }              green celebration banner
 *   gallery    { images: [names], ratio? }   1st image full width, the rest in 2
 *                                            columns. ratio of the small ones:
 *                                            "4/3" (default) | "3/4" (portrait)...
 *   people     { title, people: [{ name, role, photo }] }
 *   closing    { title, text?, tone?, divider? }   centered ending
 *                                            tone: "dark" (default) | "green"
 *
 * TO CHANGE X, EDIT Y
 *   - Add a block type   -> write a component below, add it to BLOCKS
 *                           (resolve images in announcementsService.js if needed)
 *   - Add a callout icon -> add it to CALLOUT_ICONS
 *   - Photo border       -> PHOTO_BORDER
 * ----------------------------------------------------------------------------
 */

import { MapPin, PartyPopper, Sparkles } from "lucide-react";

const GREEN_DARK = "#047857";
const GREEN_MAIN = "#059669";
const TEXT_COLOR = "#374151";
const PHOTO_BORDER = "1px solid #a7f3d0";

// ===== Heading =====
export function HeadingBlock({ text, align = "left" }: any) {
    return (
        <h3 className="text-xl font-bold" style={{ color: GREEN_DARK, textAlign: align }}>
            {text}
        </h3>
    );
}

// ===== Paragraph =====
export function ParagraphBlock({ text }) {
    return (
        <p className="text-sm leading-relaxed" style={{ color: TEXT_COLOR }}>
            {text}
        </p>
    );
}

// ===== Callout (mint box) =====
const CALLOUT_ICONS = {
    sparkles: { Icon: Sparkles, color: "#f59e0b" },
    "map-pin": { Icon: MapPin, color: GREEN_MAIN },
};

export function CalloutBlock({ title, text, icon = "sparkles" }) {
    const { Icon, color } = CALLOUT_ICONS[icon] ?? CALLOUT_ICONS.sparkles;

    return (
        <div
            className="rounded-3xl p-5 sm:p-7"
            style={{ background: "#ecfdf5", border: "1px solid #a7f3d0" }}
        >
            <Icon size={22} style={{ color }} aria-hidden="true" />
            <p className="mt-3 text-lg font-bold" style={{ color: "#0f172a" }}>
                {title}
            </p>
            <p className="mt-1 text-sm leading-relaxed" style={{ color: TEXT_COLOR }}>
                {text}
            </p>
        </div>
    );
}

// ===== Celebration banner =====
export function BannerBlock({ label, title }) {
    return (
        <div
            className="relative overflow-hidden rounded-3xl p-5 text-white sm:p-8"
            style={{
                background: `linear-gradient(135deg, ${GREEN_MAIN}, #0f766e)`,
                boxShadow: "0 12px 30px rgba(5, 150, 105, 0.25)",
            }}
        >
            <span
                aria-hidden="true"
                className="absolute -right-8 -top-10 h-40 w-40 rounded-full"
                style={{ background: "rgba(255,255,255,0.12)" }}
            />
            <span
                aria-hidden="true"
                className="absolute -bottom-10 left-1/3 h-24 w-24 rounded-full"
                style={{ background: "rgba(255,255,255,0.08)" }}
            />

            <div className="relative flex items-center gap-4">
                <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                    style={{ background: "rgba(255,255,255,0.2)" }}
                >
                    <PartyPopper size={26} style={{ color: "#fde68a" }} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                    {label && (
                        <p className="text-[0.65rem] font-bold uppercase tracking-widest" style={{ opacity: 0.85 }}>
                            {label}
                        </p>
                    )}
                    <p className="text-lg font-bold sm:text-xl">{title}</p>
                </div>
            </div>
        </div>
    );
}

// ===== Photo gallery =====
// First image is full width; if the rest don't pair up evenly, the last one is
// full width too. `ratio` is the shape of the small images (CSS aspect-ratio).
export function GalleryBlock({ imageUrls = [], ratio = "4/3" }) {
    const last = imageUrls.length - 1;
    const isFull = (i) => i === 0 || (i === last && last % 2 === 1);

    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {imageUrls.map((url, i) => (
                <img
                    key={`${url}-${i}`}
                    src={url}
                    alt=""
                    loading="lazy"
                    className={`w-full rounded-3xl object-cover ${isFull(i) ? "sm:col-span-2 aspect-video" : ""}`}
                    style={isFull(i) ? undefined : { aspectRatio: ratio }}
                />
            ))}
        </div>
    );
}

// ===== People group (e.g. promoted colleagues) =====
function initials(name) {
    return name
        .split(/[ ,]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();
}

function PersonCard({ person }) {
    return (
        <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
            {/* Photo frame: the border lives here, so it shows for photos AND initials */}
            <div
                className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl"
                style={{ border: PHOTO_BORDER, background: "#ecfdf5" }}
            >
                {person.photoUrl ? (
                    <img src={person.photoUrl} alt="" loading="lazy" className="h-full w-full object-cover" />
                ) : (
                    <span className="text-sm font-bold" style={{ color: GREEN_DARK }} aria-hidden="true">
                        {initials(person.name)}
                    </span>
                )}
            </div>

            <div className="min-w-0">
                <p className="text-sm font-bold break-words" style={{ color: "#0f172a" }}>
                    {person.name}
                </p>
                <p className="text-xs break-words" style={{ color: GREEN_MAIN }}>
                    {person.role}
                </p>
            </div>
        </div>
    );
}

export function PeopleBlock({ title, people = [] }) {
    const count = people.length;
    return (
        <section className="flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline gap-3">
                <h3 className="text-xl font-bold" style={{ color: "#0f172a" }}>
                    {title}
                </h3>
                <span className="text-xs" style={{ color: "#6b7280" }}>
                    {count} {count === 1 ? "colleague" : "colleagues"}
                </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {people.map((person) => (
                    <PersonCard key={person.name} person={person} />
                ))}
            </div>
        </section>
    );
}

// ===== Closing (centered ending of the article) =====
export function ClosingBlock({ title, text, tone = "dark", divider = false }) {
    const titleColor = tone === "green" ? GREEN_DARK : "#0f172a";

    return (
        <div
            className="text-center"
            style={divider ? { borderTop: "1px solid rgba(4, 120, 87, 0.15)", paddingTop: 32 } : undefined}
        >
            <p className="text-xl font-bold" style={{ color: titleColor }}>
                {title}
            </p>
            {text && (
                <p className="mt-2 text-sm" style={{ color: TEXT_COLOR }}>
                    {text}
                </p>
            )}
        </div>
    );
}

// ===== Single image (from API AnnouncementContent Type="Image") =====
export function ImageBlock({ imageUrl, caption }: { imageUrl?: string; caption?: string | null }) {
    if (!imageUrl) return null;
    return (
        <figure className="flex flex-col gap-2">
            <img
                src={imageUrl}
                alt={caption || ""}
                loading="lazy"
                className="w-full rounded-3xl object-cover"
            />
            {caption && (
                <figcaption className="text-center text-xs" style={{ color: "#6b7280" }}>
                    {caption}
                </figcaption>
            )}
        </figure>
    );
}

// ===== type -> component (used by the standard template) =====
const BLOCKS = {
    heading: HeadingBlock,
    paragraph: ParagraphBlock,
    callout: CalloutBlock,
    banner: BannerBlock,
    gallery: GalleryBlock,
    image: ImageBlock,
    people: PeopleBlock,
    closing: ClosingBlock,
};

export default function AnnouncementContent({ blocks = [] }) {
    return (
        <div className="flex flex-col gap-6 sm:gap-8">
            {blocks.map((block, index) => {
                const Block = BLOCKS[block.type];
                return Block ? <Block key={index} {...block} /> : null; // unknown types are skipped
            })}
        </div>
    );
}