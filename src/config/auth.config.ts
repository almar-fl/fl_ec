/**
 * Microsoft Entra ID (Azure AD) settings for MSAL.
 * Client and tenant IDs come from the .env file (VITE_ENTRA_*).
 *
 * redirectUri uses Vite's BASE_URL, so it is always
 * <origin>/EmployeeConnect/ and must be registered in Azure
 * (App registration > Authentication > Single-page application).
 */
const clientId = import.meta.env.VITE_ENTRA_CLIENT_ID;
const tenantId = import.meta.env.VITE_ENTRA_TENANT_ID;

if (!clientId || !tenantId) {
    console.error(
        "Missing VITE_ENTRA_CLIENT_ID / VITE_ENTRA_TENANT_ID in .env (restart npm run dev after adding them)."
    );
}

const appUrl = `${window.location.origin}${import.meta.env.BASE_URL}`;

export const msalConfig = {
    auth: {
        clientId,
        authority: `https://login.microsoftonline.com/${tenantId}`,
        redirectUri: appUrl, // after Microsoft login, go straight to Home
        postLogoutRedirectUri: appUrl,
        navigateToLoginRequestUrl: false,
    },
    cache: {
        // localStorage keeps the sign-in across tabs. Use "sessionStorage" to
        // sign in again for every new tab/window.
        cacheLocation: "localStorage",
    },
};

/** What we ask Microsoft for: basic sign-in + read the user's own profile. */
export const loginRequest = {
    scopes: ["User.Read"],
    extraQueryParameters: {
        domain_hint: "forestlakeparks.com",
    },
};

export const GRAPH_BASE_URL = "https://graph.microsoft.com/v1.0";

export const API_BASE_URL = (
    import.meta.env.VITE_API_BASE_URL ||
    "https://employeeconnect.forestlakeparks.com:8105/employeeconnect-admin"
).replace(/\/+$/, "");

export const API_SCOPE =
    import.meta.env.VITE_API_SCOPE ||
    "api://efd36903-b015-4f72-b596-695f6a975f28/Hub.Access";

/** Access token request for the Employee Connect .NET API. */
export const apiTokenRequest = {
    scopes: [API_SCOPE],
};

/** Same-origin URL for HR Hub (shares localStorage MSAL cache & Hub.Access token). */
export const HR_HUB_URL = import.meta.env.VITE_HR_HUB_URL || "/hr-hub/";

/** Same-origin URL for Employee Connect Admin (shares localStorage MSAL cache & Hub.Access token). */
export const EC_ADMIN_URL = import.meta.env.VITE_EC_ADMIN_URL || "/employee-connect-admin/";