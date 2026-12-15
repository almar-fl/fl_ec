/**
 * PromotionTemplate.jsx
 * ----------------------------------------------------------------------------
 * Template "promotion": for announcing promoted employees.
 *
 * LAYOUT (top to bottom)
 *   heading -> intro paragraphs -> celebration banner -> one section per rank
 *   (grid of people) -> centered closing message with a divider above it
 *
 * DATA SHAPE (announcement.content) is an OBJECT, every part optional:
 *   {
 *     heading: "Celebrating Our People and Their Growth",
 *     intro:   ["paragraph 1", "paragraph 2"],
 *     banner:  { label, title },
 *     groups:  [{ title, people: [{ name, role, photo }] }],
 *     closing: { title, text }
 *   }
 *
 * GROUP ORDER: the design shows the LOWEST rank first (Sr. Associate ... Vice
 * President). The data lists highest rank first, so REVERSE_GROUPS flips it.
 * Set it to false to show groups in the same order as the data.
 * ----------------------------------------------------------------------------
 */

import AnnouncementArticle from "../components/AnnouncementArticle";
import {
    BannerBlock,
    ClosingBlock,
    HeadingBlock,
    ParagraphBlock,
    PeopleBlock,
} from "../components/AnnouncementContent";

const REVERSE_GROUPS = true;

export default function PromotionTemplate({ announcement }) {
    const { heading, intro = [], banner, groups = [], closing } = announcement.content ?? {};
    const orderedGroups = REVERSE_GROUPS ? [...groups].reverse() : groups;

    return (
        <AnnouncementArticle announcement={announcement}>
            <div className="flex flex-col gap-6 sm:gap-8">
                {heading && <HeadingBlock text={heading} />}

                {intro.map((text, index) => (
                    <ParagraphBlock key={index} text={text} />
                ))}

                {banner && <BannerBlock {...banner} />}

                {orderedGroups.map((group) => (
                    <PeopleBlock key={group.title} title={group.title} people={group.people} />
                ))}

                {closing && <ClosingBlock {...closing} tone="dark" divider />}
            </div>
        </AnnouncementArticle>
    );
}