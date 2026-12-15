/**
 * Tabs.jsx
 * ----------------------------------------------------------------------------
 * Reusable pill tabs (the "Celebrants / Pool Party" switch).
 * Controlled component: the parent owns `value`.
 * Colors are inline styles, so no Tailwind class generation is needed.
 *
 * PROPS
 *   tabs              [{ id, label, icon?, display? }]
 *                       icon    -> any React node: an emoji string ("🎉") or a
 *                                  lucide icon (<Cake size={16} />)
 *                       display -> optional override of `display` for this tab only
 *   value             id of the active tab
 *   onChange          (id) => void
 *   display           what every tab shows (default "both"):
 *                       "both" -> icon + text
 *                       "text" -> text only (icons ignored)
 *                       "icon" -> icon only (the label becomes the accessible name)
 *                     A tab without an icon always shows its text.
 *   activeColor       text/icon color of the active tab        (default black)
 *   inactiveColor     text/icon color of the inactive tabs     (default gray)
 *   activeBackground  background of the active tab             (default white)
 *   trackBackground   background of the bar behind the tabs    (default translucent white)
 *   ariaLabel         accessible name of the tab group
 *   className / style extra classes / styles on the wrapper
 *
 * EXAMPLES
 *   <Tabs tabs={TABS} value={tab} onChange={setTab} />
 *   <Tabs tabs={TABS} value={tab} onChange={setTab} display="icon" />
 *   <Tabs tabs={TABS} value={tab} onChange={setTab}
 *         activeColor="#059669" inactiveColor="#6b7280" activeBackground="#ecfdf5" />
 *
 * TO CHANGE X, EDIT Y
 *   - Default colors              -> DEFAULT_COLORS below
 *   - Tab size / padding / text   -> TAB_CLASSES below
 *   - Corner radius of bar / tab  -> TRACK_RADIUS / TAB_RADIUS below
 * ----------------------------------------------------------------------------
 */

import { cn } from "@/utils/cn";

// ===== Default colors (every one can be overridden by a prop) =====
const DEFAULT_COLORS = {
    active: "#000000",
    inactive: "#9ca3af",
    activeBackground: "#ffffff",
    trackBackground: "rgba(255, 255, 255, 0.45)",
};

// ===== Shape and size =====
const TRACK_RADIUS = 18;
const TAB_RADIUS = 14;
const TAB_CLASSES =
    "flex cursor-pointer items-center justify-center gap-2 px-4 py-2.5 text-sm whitespace-nowrap transition-all duration-200";

export default function Tabs({
    tabs,
    value,
    onChange,
    display = "both",
    activeColor = DEFAULT_COLORS.active,
    inactiveColor = DEFAULT_COLORS.inactive,
    activeBackground = DEFAULT_COLORS.activeBackground,
    trackBackground = DEFAULT_COLORS.trackBackground,
    ariaLabel = "Tabs",
    className,
    style,
}: any) {
    return (
        <div
            role="tablist"
            aria-label={ariaLabel}
            // max-w-full + overflow-x-auto: on a narrow phone the bar scrolls
            // sideways instead of breaking the page width.
            className={cn("scrollbar-hidden inline-flex max-w-full gap-1 overflow-x-auto p-1.5", className)}
            style={{ borderRadius: TRACK_RADIUS, background: trackBackground, ...style }}
        >
            {tabs.map((tab) => {
                const isActive = tab.id === value;
                const mode = tab.display ?? display;

                // Icon-only needs an icon; without one we fall back to the text.
                const hasIcon = tab.icon !== undefined && tab.icon !== null;
                const showIcon = hasIcon && mode !== "text";
                const showText = mode !== "icon" || !hasIcon;

                return (
                    <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        // The label stays available to screen readers in icon-only mode.
                        aria-label={showText ? undefined : tab.label}
                        title={showText ? undefined : tab.label}
                        onClick={() => onChange?.(tab.id)}
                        className={cn(TAB_CLASSES, isActive ? "font-bold" : "font-medium")}
                        style={{
                            borderRadius: TAB_RADIUS,
                            color: isActive ? activeColor : inactiveColor,
                            background: isActive ? activeBackground : "transparent",
                            boxShadow: isActive ? "0 2px 8px rgba(0,0,0,0.08)" : "none",
                        }}
                    >
                        {showIcon && (
                            <span aria-hidden="true" className="flex shrink-0 items-center">
                                {tab.icon}
                            </span>
                        )}
                        {showText && tab.label}
                    </button>
                );
            })}
        </div>
    );
}