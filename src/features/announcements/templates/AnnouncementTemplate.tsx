/**
 * AnnouncementTemplate.jsx
 * ----------------------------------------------------------------------------
 * Picks the detail template named in announcement.template.
 *
 *   standard   heading, paragraphs, callout, gallery, closing (array of blocks)
 *   promotion  promoted employees grouped by rank           (content object)
 *   gallery    heading, paragraphs and a photo gallery      (content object)
 *
 * To ADD a template:
 *   1. Create templates/<Name>Template.jsx (use <AnnouncementArticle> inside).
 *   2. Import it here and add a `case` in the switch below.
 *   3. If it has images, resolve them in announcementsService.js (resolveContent).
 *   4. Set "template": "<name>" on the announcement.
 * An unknown or missing template falls back to the standard template.
 *
 * Why a switch? Every component is referenced directly in JSX, so React sees
 * stable components (no "Cannot create components during render" error).
 * ----------------------------------------------------------------------------
 */

import GalleryTemplate from "./GalleryTemplate";
import PromotionTemplate from "./PromotionTemplate";
import StandardTemplate from "./StandardTemplate";

export default function AnnouncementTemplate({ name, announcement }) {
    switch (name) {
        case "promotion":
            return <PromotionTemplate announcement={announcement} />;
        case "gallery":
            return <GalleryTemplate announcement={announcement} />;
        case "standard":
        default:
            return <StandardTemplate announcement={announcement} />;
    }
}