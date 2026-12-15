import { SearchX } from "lucide-react";
import { StatusPage } from "@/components";
import { ROUTES } from "@/constants/routes";

/**
 * Shown for any URL that doesn't match a registered route (the "*" route).
 * Same design as the Coming Soon page, with the error color ("rose").
 * To use another color, change the `color` key (see style/navColors.js).
 */
export default function NotFoundPage() {
    return (
        <StatusPage
            icon={SearchX}
            color="rose"
            title="Page Not Found"
            message="The page you're looking for doesn't exist or has been moved."
            actionLabel="Back to Dashboard"
            actionTo={ROUTES.HOME}
        />
    );
}