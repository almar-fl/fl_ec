/**
 * EmptyState.jsx
 * ----------------------------------------------------------------------------
 * Reusable "nothing found" view: icon, title, optional message and an
 * optional action button (e.g. "Clear all filters").
 * Import with: import EmptyState from "@/components/feedback/EmptyState";
 *
 * PROPS
 *   icon         "folder" | "search"  -> a built-in icon (see EmptyStateIcons.jsx)
 *                or any React element -> your own icon (e.g. <Inbox size={64} />)
 *                (default "folder")
 *   iconSize     size of the built-in icons in px (default 64)
 *   title        main text (default "Nothing found")
 *   message      optional smaller line under the title
 *   titleColor   color of the title   (default gray #9ca3af)
 *   messageColor color of the message (default = titleColor)
 *   action       optional button: { label, onClick, color? }
 *                  label    text on the button
 *                  onClick  function that runs when clicked (set by the page)
 *                  color    6-digit hex; the button is a soft tint of it
 *                           (default blue #3b82f6)
 *                no `action` -> no button is shown
 *   className    extra classes on the wrapper
 *
 * EXAMPLES
 *   Icon + title only:
 *     <EmptyState title="No forms found" />
 *
 *   With a button (Careers):
 *     <EmptyState
 *         icon="search"
 *         title="No positions match your filters"
 *         titleColor="#94a3b8"
 *         action={{ label: "Clear all filters", onClick: clearFilters, color: "#3b82f6" }}
 *     />
 *
 * TO CHANGE X, EDIT Y
 *   - Add a new built-in icon -> components/feedback/EmptyStateIcons.jsx
 *   - Title size              -> the text-lg class on the title <p>
 *   - Button look             -> the className / style on the <button>
 *   - Space around it         -> the "py-16" class on the wrapper
 * ----------------------------------------------------------------------------
 */

import { withAlpha } from "@/utils/color";
import { EMPTY_STATE_ICONS } from "./EmptyStateIcons";

const DEFAULT_TEXT_COLOR = "#9ca3af";
const DEFAULT_ACTION_COLOR = "#3b82f6";

export default function EmptyState({
    icon = "folder",
    iconSize = 64,
    title = "Nothing found",
    message,
    titleColor = DEFAULT_TEXT_COLOR,
    messageColor,
    action,
    className = "",
}: any) {
    // A string picks a built-in icon; anything else is rendered as given
    const BuiltInIcon = typeof icon === "string" ? EMPTY_STATE_ICONS[icon] : null;
    const iconNode = BuiltInIcon ? <BuiltInIcon size={iconSize} /> : icon;

    const actionColor = action?.color ?? DEFAULT_ACTION_COLOR;

    return (
        <div
            role="status"
            className={`fade-in flex flex-col items-center gap-4 py-16 text-center ${className}`}
        >
            {iconNode}

            <p className="text-lg font-bold" style={{ color: titleColor }}>
                {title}
            </p>

            {message && (
                <p className="-mt-2 text-sm" style={{ color: messageColor ?? titleColor }}>
                    {message}
                </p>
            )}

            {/* ---- Optional action button ---- */}
            {action && (
                <button
                    type="button"
                    onClick={action.onClick}
                    className="clickable-grow mt-2 cursor-pointer rounded-full px-6 py-3 text-sm font-bold"
                    style={{ background: withAlpha(actionColor, 0.12), color: actionColor }}
                >
                    {action.label}
                </button>
            )}
        </div>
    );
}