import { InteractionRequiredAuthError } from "@azure/msal-browser";
import { API_BASE_URL, apiTokenRequest } from "@/config/auth.config";
import { msalInstance } from "@/features/auth/msalInstance";

export class ApiError extends Error {
    status: number;
    details?: unknown;

    constructor(status: number, message: string, details?: unknown) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.details = details;
    }
}

let inFlightTokenPromise: Promise<string> | null = null;

/**
 * Acquires an Entra ID Bearer access token for the Employee Connect API.
 * Concurrent callers share a single in-flight promise so MSAL never collides
 * with an `interaction_in_progress` error when consent/re-auth is needed.
 */
export async function getApiAccessToken(): Promise<string> {
    if (inFlightTokenPromise) return inFlightTokenPromise;

    inFlightTokenPromise = (async () => {
        const account =
            msalInstance.getActiveAccount() ?? msalInstance.getAllAccounts()[0] ?? null;

        if (!account) {
            throw new ApiError(401, "No signed-in Microsoft account available.");
        }

        try {
            const result = await msalInstance.acquireTokenSilent({
                ...apiTokenRequest,
                account,
            });
            return result.accessToken;
        } catch (err) {
            if (err instanceof InteractionRequiredAuthError) {
                const result = await msalInstance.acquireTokenPopup({
                    ...apiTokenRequest,
                    account,
                });
                return result.accessToken;
            }
            throw err;
        }
    })();

    try {
        return await inFlightTokenPromise;
    } finally {
        inFlightTokenPromise = null;
    }
}

interface RequestOptions {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    body?: unknown;
    signal?: AbortSignal;
    headers?: Record<string, string>;
}

async function parseErrorMessage(res: Response): Promise<{ message: string; details?: unknown }> {
    const contentType = res.headers.get("content-type") ?? "";
    try {
        if (contentType.includes("application/json")) {
            const data = await res.json();
            const message =
                data?.error ||
                data?.title ||
                data?.message ||
                (typeof data === "string" ? data : `API request failed (${res.status})`);
            return { message, details: data };
        }
        const text = (await res.text()).trim();
        return { message: text || `API request failed (${res.status})` };
    } catch {
        return { message: `API request failed (${res.status})` };
    }
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { method = "GET", body, signal, headers = {} } = options;
    const token = await getApiAccessToken();

    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const url = `${API_BASE_URL}${normalizedPath}`;

    const requestHeaders: Record<string, string> = {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        ...headers,
    };

    const init: RequestInit = {
        method,
        headers: requestHeaders,
        signal,
    };

    if (body !== undefined) {
        requestHeaders["Content-Type"] = "application/json";
        init.body = JSON.stringify(body);
    }

    const res = await fetch(url, init);

    if (!res.ok) {
        const { message, details } = await parseErrorMessage(res);
        throw new ApiError(res.status, message, details);
    }

    if (res.status === 204) {
        return undefined as T;
    }

    const text = await res.text();
    if (!text) {
        return undefined as T;
    }

    return JSON.parse(text) as T;
}

export const apiClient = {
    get: <T>(path: string, signal?: AbortSignal) => apiRequest<T>(path, { method: "GET", signal }),
    post: <T>(path: string, body: unknown, signal?: AbortSignal) =>
        apiRequest<T>(path, { method: "POST", body, signal }),
    put: <T = void>(path: string, body: unknown, signal?: AbortSignal) =>
        apiRequest<T>(path, { method: "PUT", body, signal }),
    patch: <T = void>(path: string, body?: unknown, signal?: AbortSignal) =>
        apiRequest<T>(path, { method: "PATCH", body, signal }),
};
