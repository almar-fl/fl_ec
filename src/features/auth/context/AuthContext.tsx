import { createContext, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { InteractionStatus } from "@azure/msal-browser";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "@/config/auth.config";
import { fetchGraphPhoto, fetchGraphProfile } from "../services/graphService";

export const AuthContext = createContext(null);

/**
 * Builds the app's user object from the Microsoft account + Graph data.
 * Same shape the rest of the app already uses (firstName, fullName, role,
 * company, avatarUrl), plus email, department and officeLocation.
 * Falls back to the sign-in token's data if Graph is unavailable.
 * To change what "role" / "company" show, edit the two fallbacks below.
 */
function buildUser(account, graph, avatarUrl) {
    const fullName = graph?.displayName || account.name || account.username;
    const [firstGuess, ...rest] = fullName.split(" ");

    return {
        firstName: graph?.givenName || firstGuess,
        lastName: graph?.surname || rest.join(" "),
        fullName,
        email: graph?.mail || graph?.userPrincipalName || account.username,
        role: graph?.jobTitle || "Employee",
        department: graph?.department ?? null,
        company: graph?.companyName || "Alexcy",
        officeLocation: graph?.officeLocation ?? null,
        avatarUrl, // null = initials are shown
    };
}

const SILENT_REDIRECT_KEY = "ec-tried-silent-redirect";
const LAST_LOGIN_HINT_KEY = "ec-last-login-hint";

function hasTriedSilentRedirect() {
    try {
        return sessionStorage.getItem(SILENT_REDIRECT_KEY) === "1";
    } catch {
        // If sessionStorage is unavailable, skip redirect to avoid loops
        return true;
    }
}

function markSilentRedirectTried() {
    try {
        sessionStorage.setItem(SILENT_REDIRECT_KEY, "1");
        return true;
    } catch {
        return false;
    }
}

function clearSilentRedirectTried() {
    try {
        sessionStorage.removeItem(SILENT_REDIRECT_KEY);
    } catch {
        /* ignore */
    }
}

function getLastLoginHint() {
    try {
        return localStorage.getItem(LAST_LOGIN_HINT_KEY) || undefined;
    } catch {
        return undefined;
    }
}

function saveLastLoginHint(username) {
    if (!username) return;
    try {
        localStorage.setItem(LAST_LOGIN_HINT_KEY, username);
    } catch {
        /* ignore */
    }
}

function clearLastLoginHint() {
    try {
        localStorage.removeItem(LAST_LOGIN_HINT_KEY);
    } catch {
        /* ignore */
    }
}

/**
 * Provides the signed-in user and the auth status to the whole app.
 *
 * status:
 *  - "loading"          checking for a session / signing in silently
 *  - "authenticated"    user is signed in (user is filled in)
 *  - "unauthenticated"  show the Login page
 *
 * Cross-OS automatic login (Windows, macOS, Android, iOS):
 *  1. Try hidden-iframe ssoSilent (fast, zero flicker on Windows Edge/Chrome
 *     with PRT/WAM and desktop browsers where Entra cookies are allowed).
 *  2. If ssoSilent fails (e.g. iOS/macOS Safari ITP blocking third-party
 *     cookies, Firefox ETP, or mobile Enterprise SSO plug-ins that only
 *     intercept top-level navigations), fall back ONCE per session to a
 *     top-level silent redirect: loginRedirect({ ...loginRequest, prompt: "none" }).
 *  3. If no OS/browser Microsoft session exists, Entra redirects right back
 *     without showing a prompt, and we render the Login page.
 */
export function AuthProvider({ children }) {
    const { instance, accounts, inProgress } = useMsal();
    const account = accounts[0] ?? null;
    const accountId = account?.homeAccountId;

    const [status, setStatus] = useState("loading");
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);
    const triedSilent = useRef(false);

    const skipAutoLogin =
        inProgress === InteractionStatus.None &&
        !account &&
        hasTriedSilentRedirect();

    // --- 1. No account yet: try automatic OS/browser sign-in ---
    useEffect(() => {
        if (inProgress !== InteractionStatus.None) return; // wait for MSAL
        if (account) return; // handled by the effect below
        if (skipAutoLogin) return; // already returned from silent redirect or logged out
        if (triedSilent.current) return; // already attempted in this mount
        triedSilent.current = true;

        const loginHint = getLastLoginHint();
        const silentReq = loginHint
            ? { ...loginRequest, loginHint }
            : loginRequest;

        // Step A: Hidden iframe ssoSilent (best UX on Windows/desktop Chromium)
        instance
            .ssoSilent(silentReq)
            .then((result) => {
                instance.setActiveAccount(result.account);
            })
            .catch(async () => {
                // Step B: Top-level silent redirect for iOS/macOS Safari,
                // Firefox ETP, and mobile Enterprise SSO plug-ins.
                if (!markSilentRedirectTried()) {
                    setStatus("unauthenticated");
                    return;
                }
                try {
                    await instance.loginRedirect({
                        ...loginRequest,
                        prompt: "none",
                    });
                } catch {
                    setStatus("unauthenticated");
                }
            });
    }, [instance, inProgress, account, skipAutoLogin]);

    // --- 2. Account available: load the Microsoft profile + photo ---
    useEffect(() => {
        if (!account) return;
        let cancelled = false;
        let photoUrl = null;

        clearSilentRedirectTried();
        saveLastLoginHint(account.username);

        (async () => {
            instance.setActiveAccount(account);
            let graph = null;
            try {
                const { accessToken } = await instance.acquireTokenSilent({
                    ...loginRequest,
                    account,
                });
                const [me, photo] = await Promise.all([
                    fetchGraphProfile(accessToken),
                    fetchGraphPhoto(accessToken, account.homeAccountId),
                ]);
                graph = me;
                photoUrl = photo;
            } catch (e) {
                // Not fatal: we still sign the user in with the token's basic data
                console.warn("Could not load the Microsoft profile:", e);
            }

            if (cancelled) {
                if (photoUrl) URL.revokeObjectURL(photoUrl);
                return;
            }
            setUser(buildUser(account, graph, photoUrl));
            setStatus("authenticated");
        })();

        return () => {
            cancelled = true;
        };
        // accountId (not the account object) so it only re-runs for a new account
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [instance, accountId]);

    // --- Manual sign-in (Login page button) ---
    const signIn = useCallback(async () => {
        setError(null);
        clearSilentRedirectTried();
        try {
            await instance.loginRedirect(loginRequest); // goes to Microsoft, then back to Home
        } catch (e) {
            setError("Sign-in failed. Please try again.");
            console.error(e);
        }
    }, [instance]);

    // --- Sign out ---
    const logout = useCallback(async () => {
        clearLastLoginHint();
        markSilentRedirectTried(); // avoid immediate auto-login after explicit logout
        try {
            await instance.logoutRedirect({
                account: account ?? undefined,
            });
        } catch (e) {
            console.error("Sign-out failed:", e);
        }
    }, [instance, account]);

    const effectiveStatus = skipAutoLogin ? "unauthenticated" : status;

    const value = useMemo(
        () => ({ user, status: effectiveStatus, error, signIn, logout }),
        [user, effectiveStatus, error, signIn, logout]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}