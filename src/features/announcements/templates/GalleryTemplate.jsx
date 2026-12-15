/**
 * GalleryTemplate.jsx
 * ----------------------------------------------------------------------------
 * Template "gallery": event / photo stories (e.g. the NFDA delegation).
 *
 * LAYOUT: heading -> paragraphs -> photo gallery (1st full width, the rest in
 * 2 columns). No callout and no closing message.
 *
 * DATA SHAPE (announcement.content) is an OBJECT:
 *   {
 *     heading:    "Our Biggest NFDA Delegation to Date",
 *     paragraphs: ["text 1", "text 2"],
 *     images:     ["nfda/lake.webp", "nfda/group-1.webp", "nfda/group-2.webp"],
 *     ratio:      "3/4"      (optional; shape of the small photos, default "4/3")
 *   }
 * ----------------------------------------------------------------------------
 */

import AnnouncementArticle from "../components/AnnouncementArticle";
import { GalleryBlock, HeadingBlock, ParagraphBlock } from "../components/AnnouncementContent";

export default function GalleryTemplate({ announcement }) {
    const { heading, paragraphs = [], imageUrls = [], ratio } = announcement.content ?? {};

    return (
        <AnnouncementArticle announcement={announcement}>
            <div className="flex flex-col gap-6 sm:gap-8">
                {heading && <HeadingBlock text={heading} />}

                {paragraphs.map((text, index) => (
                    <ParagraphBlock key={index} text={text} />
                ))}

                {imageUrls.length > 0 && <GalleryBlock imageUrls={imageUrls} ratio={ratio} />}
            </div>
        </AnnouncementArticle>
    );
}