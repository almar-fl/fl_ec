import { PublicClientApplication } from "@azure/msal-browser";
import { msalConfig } from "@/config/auth.config";

/** The single MSAL instance used by the whole app (see main.jsx, AppProviders). */
export const msalInstance = new PublicClientApplication(msalConfig);