/**
 * announcementsService.js
 * ----------------------------------------------------------------------------
 * Data access for announcements. Right now it reads src/data/announcements.data.json.
 *
 * Images: the JSON only stores FILE NAMES (e.g. "announcements-1.png"). This file
 * turns each name into the real URL, using the files in
 * src/assets/features/announcements/ (subfolders are allowed: "nfda/lake.webp").
 *   - item.image        -> item.imageUrl   (picture on the list card)
 *   - item.heroImage    -> item.heroUrl    (big picture on the detail page;
 *                                           optional, falls back to image)
 *   - standard:  gallery "images" -> block.imageUrls, people[].photo -> photoUrl
 *   - promotion: groups[].people[].photo -> photoUrl
 *   - gallery:   content.images -> content.imageUrls
 *
 * To connect the real API later, replace the data source in the two fetch
 * functions and set the URLs from the API fields instead of toUrl().
 * To support a new template with images -> add a case in resolveContent.
 * ----------------------------------------------------------------------------
 */

import announcementsData from "@/data/announcements.data.json";

// ===== Image lookup =====
const imageModules = import.meta.glob(
  "@/assets/features/announcements/**/*.{png,jpg,jpeg,webp,avif}",
  { eager: true, import: "default" },
);
const FOLDER_MARKER = "/assets/features/announcements/";
const imageByName = Object.fromEntries(
  Object.entries(imageModules).map(([path, url]) => [path.split(FOLDER_MARKER)[1], url]),
);
const toUrl = (name) => imageByName[name] ?? null;

// ===== Helpers =====
const withPhotoUrls = (people = []) => people.map((p) => ({ ...p, photoUrl: toUrl(p.photo) }));
const toUrls = (names = []) => names.map(toUrl).filter(Boolean);

// "standard" blocks: attach image URLs
function resolveBlock(block) {
  switch (block.type) {
    case "gallery":
      return { ...block, imageUrls: toUrls(block.images) };
    case "people":
      return { ...block, people: withPhotoUrls(block.people) };
    default:
      return block;
  }
}

// Content differs per template, so each template resolves its own images.
function resolveContent(item) {
  const content = item.content ?? {};

  switch (item.template) {
    case "promotion":
      return {
        ...content,
        groups: (content.groups ?? []).map((group) => ({
          ...group,
          people: withPhotoUrls(group.people),
        })),
      };
    case "gallery":
      return { ...content, imageUrls: toUrls(content.images) };
    default:
      return (Array.isArray(item.content) ? item.content : []).map(resolveBlock);
  }
}

function toAnnouncement(item) {
  return {
    ...item,
    imageUrl: toUrl(item.image),
    heroUrl: item.heroImage ? toUrl(item.heroImage) : null,
    content: resolveContent(item),
  };
}

// ===== Public API =====
export async function fetchAnnouncements() {
  return [...announcementsData]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)) // newest first
    .map(toAnnouncement);
}

/** Returns one announcement, or null when the id does not exist. */
export async function fetchAnnouncementById(id) {
  const item = announcementsData.find((entry) => String(entry.id) === String(id));
  return item ? toAnnouncement(item) : null;
}

/**
 * Latest announcements for the Home page (newest first, limited).
 * Reuses fetchAnnouncements so the sorting and image lookup live in one place.
 */
export async function fetchLatestAnnouncements(limit = 3) {
  const all = await fetchAnnouncements();
  return all.slice(0, limit);
}