/**
 * StandardTemplate.jsx
 * ----------------------------------------------------------------------------
 * Template "standard": for normal announcements (news, notices, events).
 *
 * DATA SHAPE (announcement.content): an ARRAY of blocks, in the order shown.
 *   heading | paragraph | callout | gallery | closing   (see AnnouncementContent.jsx)
 *
 * To allow another block here -> add it in AnnouncementContent.jsx (BLOCKS).
 * ----------------------------------------------------------------------------
 */

import AnnouncementArticle from "../components/AnnouncementArticle";
import AnnouncementContent from "../components/AnnouncementContent";

export default function StandardTemplate({ announcement }) {
    // Guard: if the data has another shape, show nothing instead of crashing.
    const blocks = Array.isArray(announcement.content) ? announcement.content : [];

    return (
        <AnnouncementArticle announcement={announcement}>
            <AnnouncementContent blocks={blocks} />
        </AnnouncementArticle>
    );
}