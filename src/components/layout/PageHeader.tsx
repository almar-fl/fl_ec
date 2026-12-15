/**
 * PageHeader.jsx
 * ----------------------------------------------------------------------------
 * Reusable page title block: a colored icon box, a title (with an optional
 * emoji) and an optional subtitle. Used at the top of every page.
 * Colors are inline styles, so no Tailwind class generation is needed.
 *
 * PROPS
 *   title        main heading text (required)
 *   subtitle     small text under the title (optional)
 *   emoji        emoji shown after the title, e.g. "🎂" (optional)
 *   icon         a lucide icon COMPONENT, not an element: icon={Cake}
 *   color        icon box color, 6-digit hex:
 *                  "#10b981"              -> a solid color (a soft gradient is made from it)
 *                  ["#f43f5e", "#ec4899"] -> your own gradient [from, to]
 *   animation    CSS class for the icon box (default "tilt-loop").
 *                Pass "" to turn the animation off.
 *   iconSize     size of the icon inside the box, in px (default 26)
 *   boxSize      maximum size of the icon box, in px (default 67)
 *   actions      optional node shown on the right (buttons, filters...)
 *   className / style   extra classes / styles on the wrapper
 *
 * EXAMPLES
 *   <PageHeader title="Birthdays" icon={Cake} color="#ec4899" />
 *   <PageHeader title="September Celebrants" emoji="🎂" subtitle="84 birthdays"
 *               icon={Cake} color={["#f43f5e", "#ec4899"]} />
 *
 * TO CHANGE X, EDIT Y
 *   - Default icon box size -> DEFAULT_BOX_SIZE below
 *   - Default animation     -> DEFAULT_ANIMATION below (class lives in style/theme.css)
 *   - Title / subtitle size -> the classes on <h1> and <p> below
 * ----------------------------------------------------------------------------
 */

import { withAlpha } from "@/utils/color";

const DEFAULT_BOX_SIZE = 67;
const DEFAULT_ICON_SIZE = 26;
const DEFAULT_ANIMATION = "tilt-loop";
const DEFAULT_COLOR = "#10b981"; // brand green

// ===== Color -> { from, to } for the gradient, and the shadow color =====
function resolveGradient(color) {
    if (Array.isArray(color)) {
        const [from, to = from] = color;
        return { from, to };
    }
    // Single color: the gradient goes from the color to a slightly lighter shade of it.
    const base = color || DEFAULT_COLOR;
    return { from: base, to: withAlpha(base, 0.8) };
}

export default function PageHeader({
    title,
    subtitle,
    emoji,
    icon: Icon,
    color = DEFAULT_COLOR,
    animation = DEFAULT_ANIMATION,
    iconSize = DEFAULT_ICON_SIZE,
    boxSize = DEFAULT_BOX_SIZE,
    actions,
    className = "",
    style,
}: any) {
    const { from, to } = resolveGradient(color);
    // Shadow uses the main (last) color; withAlpha needs a hex string.
    const shadowBase = Array.isArray(color) ? (color[1] ?? color[0]) : color || DEFAULT_COLOR;

    return (
        <div
            className={`flex flex-wrap items-center justify-between gap-4 ${className}`}
            style={style}
        >
            <div className="flex min-w-0 items-center gap-4">
                {/* ===== Icon box (only when an icon is given) ===== */}
                {Icon && (
                    <div
                        aria-hidden="true"
                        className={`flex shrink-0 items-center justify-center text-white ${animation}`}
                        style={{
                            // Never bigger than boxSize; shrinks a little on very narrow phones.
                            width: `min(${boxSize}px, 14vw)`,
                            height: `min(${boxSize}px, 14vw)`,
                            maxWidth: boxSize,
                            maxHeight: boxSize,
                            borderRadius: 18,
                            background: `linear-gradient(135deg, ${from}, ${to})`,
                            boxShadow: `0 8px 20px ${withAlpha(shadowBase, 0.35)}`,
                        }}
                    >
                        <Icon size={iconSize} />
                    </div>
                )}

                {/* ===== Title + subtitle ===== */}
                <div className="min-w-0">
                    <h1 className="text-[1.35rem] font-bold leading-tight text-black sm:text-[1.6rem]">
                        {title}
                        {emoji && (
                            <span aria-hidden="true" className="ml-2">
                                {emoji}
                            </span>
                        )}
                    </h1>
                    {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
                </div>
            </div>

            {/* ===== Optional right side (buttons, filters...) ===== */}
            {actions && <div className="shrink-0">{actions}</div>}
        </div>
    );
}