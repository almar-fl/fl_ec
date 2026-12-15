import { Wrench } from "lucide-react";
import { StatusPage } from "@/components";
import { ROUTES } from "@/constants/routes";
import { useCurrentRoute } from "@/hooks/useCurrentRoute";
import { getNavColor } from "@/style/navColors";

// Coming Soon always uses the brand (primary) green and the wrench icon,
// whichever section the user opened. To change it, edit these two lines.
const PLACEHOLDER_ICON = Wrench;
const PLACEHOLDER_COLOR = "brand";

/**
 * "Coming Soon" page for sections that aren't built yet.
 * The section name is highlighted in the primary color.
 */
export default function PlaceholderPage() {
    const { title } = useCurrentRoute();

    return (
        <StatusPage
            icon={PLACEHOLDER_ICON}
            color={PLACEHOLDER_COLOR}
            title="Coming Soon"
            message={
                <>
                    The{" "}
                    {/* Section name in the primary color */}
                    <strong style={{ color: getNavColor(PLACEHOLDER_COLOR).text }}>
                        {title}
                    </strong>{" "}
                    section is being built by the IT team. Check back soon!
                </>
            }
            actionLabel="Back to Dashboard"
            actionTo={ROUTES.HOME}
        />
    );
}