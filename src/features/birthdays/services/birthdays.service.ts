/**
 * birthdays.service.js
 * ---------------------------------------------------------------
 * PURPOSE: Loads the birthdays data and gives each person an image URL
 * (`photoUrl`). When an API replaces the JSON, only this file changes;
 * the hooks and pages stay the same.
 *
 * USED BY
 *  - Birthdays page -> getBirthdays()          (company -> location -> people)
 *  - Home page      -> getHomeCelebrants()     (flat list, random pick)
 *
 * WHICH IMAGE A PERSON GETS (first match wins)
 *  1. Real photo  : person.photo (or the slug of the name) found in
 *                   assets/features/home/birthdays/
 *  2. Gender icon : person.gender ("male" | "female") -> one of the icons in
 *                   assets/features/birthdays/ named male-1.png ... female-5.png.
 *                   Chosen from the person's id, so it is the same on every visit.
 *  3. Nothing     : photoUrl is null and the avatar shows the initials.
 *
 * TO CHANGE X, EDIT Y
 *  - Photos folder / allowed formats -> the resolvePhoto glob below
 *  - Icons folder / allowed formats  -> the ICON_MODULES glob below
 *  - Icon file name prefixes         -> GENDER_ICON_PREFIX
 *  - How an icon is chosen           -> pickGenderIcon
 *  - Data source (API later)         -> the birthdaysData import below
 *  - How many show on Home           -> HOME_BIRTHDAYS_LIMIT
 *  - Home card emojis                -> HOME_CARD_EMOJIS (or "emoji" on a person)
 *  - Head office text                -> HEAD_OFFICE_LABEL
 * ---------------------------------------------------------------
 */
import birthdaysData from "@/data/birthdays.data.json";
import { createAssetResolver } from "@/utils/assets";
import { pickRandom } from "@/utils/array";
import { slugify } from "@/utils/string";

const HEAD_OFFICE_LABEL = "Head Office";
const HOME_BIRTHDAYS_LIMIT = 5;
const HOME_CARD_EMOJIS = ["🎂", "🎉", "🎊", "🥳", "🎈"];

/* ---------------------------------------------------------------
 * IMAGES (import.meta.glob must be written literally)
 * --------------------------------------------------------------- */

// ===== Real photos =====
const resolvePhoto = createAssetResolver(
    import.meta.glob("/src/assets/features/home/birthdays/*.{jpg,jpeg,png,webp,avif}", {
        eager: true,
        import: "default",
    })
);

// ===== Gender icons (only files directly in this folder) =====
const ICON_MODULES = import.meta.glob(
    "/src/assets/features/birthdays/*.{png,jpg,jpeg,webp,avif,svg}",
    { eager: true, import: "default" }
);

// File name prefix of each gender's icons: "female-1.png", "male-3.png"...
const GENDER_ICON_PREFIX = {
    female: "female-",
    male: "male-",
};

// Collects the icon URLs whose file name starts with the prefix, sorted by name.
function collectIcons(prefix) {
    return Object.entries(ICON_MODULES)
        .filter(([path]) => path.split("/").pop().startsWith(prefix))
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([, url]) => url);
}

const GENDER_ICONS = {
    female: collectIcons(GENDER_ICON_PREFIX.female),
    male: collectIcons(GENDER_ICON_PREFIX.male),
};

// Same person -> same icon every time (based on id, cycles through the icons).
function pickGenderIcon(person) {
    const icons = GENDER_ICONS[person.gender];
    if (!icons || icons.length === 0) return null;
    return icons[Math.abs(Number(person.id) || 0) % icons.length];
}

/* ---------------------------------------------------------------
 * BIRTHDAYS PAGE
 * --------------------------------------------------------------- */

/** Returns the JSON companies with `photoUrl` added to every person. */
export function getBirthdays() {
    return birthdaysData.companies.map((company) => ({
        ...company,
        locations: company.locations.map((location) => ({
            ...location,
            people: location.people.map((person) => ({
                ...person,
                // photo -> name slug -> gender icon -> null (initials)
                photoUrl:
                    resolvePhoto(person.photo) ??
                    resolvePhoto(slugify(person.name)) ??
                    pickGenderIcon(person),
            })),
        })),
    }));
}

/* ---------------------------------------------------------------
 * HOME PAGE
 * --------------------------------------------------------------- */

/** Head office -> "Head Office"; site -> the site's name. */
const getLocationLabel = (location) =>
    location.type === "site" ? location.name ?? "Site" : HEAD_OFFICE_LABEL;

/**
 * Random celebrants for the Home page. Each person gets: uid, company,
 * locationType, locationLabel, avatarUrl (= photoUrl) and an emoji.
 */
export function getHomeCelebrants({ count = HOME_BIRTHDAYS_LIMIT } = {}) {
    const everyone = getBirthdays().flatMap((company) =>
        company.locations.flatMap((location) =>
            location.people.map((person) => ({
                ...person,
                uid: `${company.id}-${location.type}-${location.name ?? "main"}-${person.id}`,
                company: company.name,
                locationType: location.type,
                locationLabel: getLocationLabel(location),
                avatarUrl: person.photoUrl,
            }))
        )
    );

    return pickRandom(everyone, count).map((person, i) => ({
        ...person,
        emoji: person.emoji ?? HOME_CARD_EMOJIS[i % HOME_CARD_EMOJIS.length],
    }));
}