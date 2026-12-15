import { useMemo } from "react";
import { matchPath, useLocation } from "react-router-dom";
import { APP_ROUTES } from "@/app/router/routes.config";

// Returned when the URL doesn't match any registered route.
// hideFooter: the Not Found page has no footer.
const NOT_FOUND = { title: "Page Not Found", hideFooter: true };

/**
 * Returns the route definition ({ path, title, component, hideFooter })
 * for the current URL. Any component can use it to read the current page's
 * title or whether the footer should be hidden.
 */
export function useCurrentRoute() {
    const { pathname } = useLocation();

    return useMemo(
        () =>
            APP_ROUTES.find((route) =>
                matchPath({ path: route.path, end: true }, pathname)
            ) ?? NOT_FOUND,
        [pathname]
    );
}