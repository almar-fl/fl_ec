/**
 * Card.jsx
 * ---------------------------------------------------------------
 * PURPOSE: Reusable white rounded surface used everywhere
 * (announcements, birthdays, new hires, idea box, forms, quick links...).
 *
 * PROPS
 *  - as          : element/component to render (default "div"). Use as={Link} + to="/x"
 *                  to make a whole card a link, or as="button" for a clickable card.
 *  - hover       : optional hover animation (default "none"):
 *                    "none"  -> no animation
 *                    "lift"  -> moves up slightly on hover (non-clickable cards)
 *                    "slide" -> moves right on hover + press effect (clickable cards)
 *                    "grow"  -> grows slightly on hover, back to normal on leave,
 *                               + press effect (clickable cards, e.g. Forms)
 *  - interactive : legacy shortcut, same as hover="slide". Kept so existing pages still work.
 *  - padded      : false -> removes the default padding (for full-bleed content).
 *  - className   : extra Tailwind classes.
 *  - style       : extra inline styles (merged AFTER the defaults).
 *
 * TO CHANGE X, EDIT Y
 *  - Corner radius / shadow  -> --card-radius / --card-shadow in style/theme.css
 *  - Default padding         -> the "p-5" class below
 *  - How much "grow" grows   -> the 1.03 in `clickable-grow` (style/theme.css)
 *  - Add a new hover effect  -> add a CSS class in theme.css, then add it to HOVER_CLASSES
 * ---------------------------------------------------------------
 */
import { cn } from "@/utils/cn";

// ===== Hover effect -> CSS class (classes are defined in style/theme.css) =====
const HOVER_CLASSES = {
    none: "",
    lift: "hover-lift",
    slide: "clickable-slide",
    grow: "card-grow",   // was "clickable-grow"; softer scale for cards
};

export default function Card({
    as: Component = "div",
    hover = "none",
    interactive = false,
    padded = true,
    className,
    style,
    children,
    ...rest
}: any) {
    // `interactive` is the old way of asking for the slide effect
    const effect = interactive && hover === "none" ? "slide" : hover;

    return (
        <Component
            className={cn(
                "block bg-white",
                padded && "p-5",
                HOVER_CLASSES[effect],
                className
            )}
            // Inline styles (not Tailwind classes) so they always apply.
            style={{
                borderRadius: "var(--card-radius)",
                boxShadow: "var(--card-shadow)",
                ...style,
            }}
            {...rest}
        >
            {children}
        </Component>
    );
}