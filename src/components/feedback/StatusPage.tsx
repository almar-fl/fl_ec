import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { getNavColor } from "@/style/navColors";
import Button from "../forms/Button";

/**
 * Full-area, centered status screen: tilting icon, title, message, button.
 * Used by PlaceholderPage (Coming Soon) and NotFoundPage.
 *
 * Props:
 *  - icon         lucide icon component
 *  - color        color key from style/navColors.js (icon + glow)
 *  - title        large heading
 *  - message      text or JSX under the heading
 *  - actionLabel  button text
 *  - actionTo     button destination (button is hidden if omitted)
 */
export default function StatusPage({
    icon: Icon,
    color = "brand",
    title,
    message,
    actionLabel,
    actionTo,
}) {
    const colors = getNavColor(color);

    return (
        // flex-1 fills the height given by MainLayout, so the content is centered
        <section className="flex flex-1 flex-col items-center justify-center text-center">
            {/* The icon AND its background tilt together (tilt-loop, theme.css) */}
            <div
                className="tilt-loop mb-6 flex h-20 w-20 items-center justify-center rounded-3xl"
                style={{
                    background: `linear-gradient(135deg, ${colors.alpha(0.12)}, ${colors.alpha(0.28)})`,
                    boxShadow: `0 12px 28px -8px ${colors.alpha(0.35)}`,
                    color: colors.main,
                }}
            >
                <Icon className="h-7 w-7" />
            </div>

            <h1 className="text-3xl font-bold text-slate-900">{title}</h1>

            <p className="mt-3 max-w-sm text-base leading-relaxed text-slate-500">
                {message}
            </p>

            {actionTo && (
                <Button as={Link} to={actionTo} variant="brand" size="lg" className="mt-6">
                    <ArrowLeft className="h-4 w-4" />
                    {actionLabel}
                </Button>
            )}
        </section>
    );
}