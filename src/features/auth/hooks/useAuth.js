import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

/**
 * Access the current user: const { user } = useAuth();
 * Must be used inside <AuthProvider> (see app/providers/AppProviders.jsx).
 */
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}