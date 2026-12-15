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

/**
 * Provides the signed-in user and the auth status to the whole app.
 *
 * status:
 *  - "loading"          checking for a session / signing in silently
 *  - "authenticated"    user is signed in (user is filled in)
 *  - "unauthenticated"  show the Login page
 *
 * Automatic login: if there is no cached account, we try ONE silent
 * Microsoft sign-in using the device/browser session (ssoSilent). If that
 * fails, status becomes "unauthenticated" and the user clicks the button
 * on the Login page (signIn).
 */
export function AuthProvider({ children }) {
    const { instance, accounts, inProgress } = useMsal();
    const account = accounts[0] ?? null;
    const accountId = account?.homeAccountId;

    const [status, setStatus] = useState("loading");
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);
    const triedSilent = useRef(false);

    // --- 1. No account yet: try the automatic (device) sign-in once ---
    useEffect(() => {
        if (inProgress !== InteractionStatus.None) return; // wait for MSAL
        if (account) return; // handled by the effect below
        if (triedSilent.current) return; // result handled by the promise below
        triedSilent.current = true;

        instance
            .ssoSilent(loginRequest)
            .then((result) => instance.setActiveAccount(result.account))
            .catch(() => setStatus("unauthenticated")); // show the Login page
    }, [instance, inProgress, account]);

    // --- 2. Account available: load the Microsoft profile + photo ---
    useEffect(() => {
        if (!account) return;
        let cancelled = false;
        let photoUrl = null;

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
        try {
            await instance.loginRedirect(loginRequest); // goes to Microsoft, then back to Home
        } catch (e) {
            setError("Sign-in failed. Please try again.");
            console.error(e);
        }
    }, [instance]);

    const value = useMemo(
        () => ({ user, status, error, signIn }),
        [user, status, error, signIn]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}