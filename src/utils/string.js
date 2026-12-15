/**
 * Builds avatar initials from a name, e.g. ("John", "Doe") -> "JD".
 */
export function getInitials(firstName = "", lastName = "") {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

/**
 * Builds initials from a full name string, using the first and last word:
 * "John Doe" -> "JD", "Maria de la Cruz" -> "MC", "Madonna" -> "M".
 * Reuses getInitials so the rule lives in one place.
 */
export function getInitialsFromName(fullName = "") {
    const [first = "", ...rest] = fullName.trim().split(/\s+/);
    const last = rest.length > 0 ? rest[rest.length - 1] : "";
    return getInitials(first, last);
}

/**
 * Full name of a user object, whatever shape it has:
 * { name } | { fullName } | { firstName, lastName }. Returns "" if none.
 */
export function getFullName(user) {
    if (!user) return "";
    const joined = [user.firstName, user.lastName].filter(Boolean).join(" ");
    return (user.name || user.fullName || joined || "").trim();
}

/**
 * "John Doe" -> "john-doe". Used to match file names to people.
 * Removes accents, lowercases, and turns anything that isn't a letter or digit into "-".
 */
export function slugify(text = "") {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}