/// <reference types="vite/client" />
import "react";

interface ImportMetaEnv {
    readonly VITE_ENTRA_CLIENT_ID: string;
    readonly VITE_ENTRA_TENANT_ID: string;
    readonly VITE_API_BASE_URL: string;
    readonly VITE_API_SCOPE: string;
    readonly VITE_HR_HUB_URL?: string;
    readonly VITE_EC_ADMIN_URL?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

declare module "react" {
    interface CSSProperties {
        [key: `--${string}`]: string | number | undefined;
    }
}
