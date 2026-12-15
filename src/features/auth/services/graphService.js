import { GRAPH_BASE_URL } from "@/config/auth.config";

/**
 * Calls to Microsoft Graph for the signed-in user's own data.
 * Needs the "User.Read" permission (already requested at login).
 */
const FIELDS =
    "displayName,givenName,surname,mail,userPrincipalName,jobTitle,department,companyName,officeLocation";

const headers = (accessToken) => ({ Authorization: `Bearer ${accessToken}` });

/** Name, email, job title, department... of the signed-in user. */
export async function fetchGraphProfile(accessToken) {
    const res = await fetch(`${GRAPH_BASE_URL}/me?$select=${FIELDS}`, {
        headers: headers(accessToken),
    });
    if (!res.ok) throw new Error(`Graph /me failed (${res.status})`);
    return res.json();
}

// How long to remember that an account has no photo (then ask again)
const NO_PHOTO_TTL_MS = 7 * 24 * 60 * 60 * 1000;

const noPhotoKey = (accountId) => `ec-no-photo:${accountId}`;

/** True if we already learned this account has no photo, recently. */
function knowsNoPhoto(accountId) {
    try {
        const saved = Number(localStorage.getItem(noPhotoKey(accountId)));
        return saved > 0 && Date.now() - saved < NO_PHOTO_TTL_MS;
    } catch {
        return false;
    }
}

function rememberNoPhoto(accountId) {
    try {
        localStorage.setItem(noPhotoKey(accountId), String(Date.now()));
    } catch {
        /* storage unavailable: ignore */
    }
}

/**
 * Profile photo as a temporary browser URL, or null if the user has none
 * (the avatar then shows initials).
 * The browser prints a 404 line in the console the first time it learns
 * there is no photo; we remember it so the request isn't repeated.
 *
 * @param {string} accessToken
 * @param {string} accountId - account.homeAccountId (key for the memory)
 */
export async function fetchGraphPhoto(accessToken, accountId) {
    if (knowsNoPhoto(accountId)) return null; // no request, no console error

    try {
        const res = await fetch(`${GRAPH_BASE_URL}/me/photo/$value`, {
            headers: headers(accessToken),
        });
        if (!res.ok) {
            if (res.status === 404) rememberNoPhoto(accountId);
            return null;
        }
        return URL.createObjectURL(await res.blob());
    } catch {
        return null; // network problem: initials
    }
}