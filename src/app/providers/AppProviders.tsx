import { MsalProvider } from "@azure/msal-react";
import { AuthProvider } from "@/features/auth/context/AuthContext";
import { msalInstance } from "@/features/auth/msalInstance";
import { DataProvider } from "@/contexts/DataContext";
import { BookingProvider } from "@/contexts/BookingContext";

/**
 * Single place for global context providers.
 * Order matters: AuthProvider uses MSAL, so MsalProvider wraps it.
 * Add future providers here.
 */
export default function AppProviders({ children }) {
    return (
        <MsalProvider instance={msalInstance}>
            <AuthProvider>
                <DataProvider>
                    <BookingProvider>{children}</BookingProvider>
                </DataProvider>
            </AuthProvider>
        </MsalProvider>
    );
}