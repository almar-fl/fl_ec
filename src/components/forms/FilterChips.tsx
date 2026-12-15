/**
 * FilterChips.jsx
 * ----------------------------------------------------------------------------
 * Reusable row of filter chips. Wraps on small screens.
 * Colors are inline styles, so no Tailwind class generation is needed.
 *
 * PROPS
 *   options      [{ id, label, count?, color? }]
 *                  count -> shows a small count badge inside the chip
 *                  color -> per-chip color (overrides activeColor), 6-digit hex
 *   value        id of the active chip (optional; omit it for view-only chips)
 *   onChange     (id) => void
 *   interactive  true (default) -> chips are buttons you can click
 *                false          -> view-only: plain labels, no hover/press
 *                                  animation, no pointer cursor, not focusable
 *   activeColor  color of the active chip           (default green)
 *   activeTextColor  text color on a solid active chip (default white)
 *   variant      "solid"  -> white chips, active chip filled with its color
 *                "tinted" -> every chip tinted with its own color + border
 *   size         "md" (default) | "sm"  -> chip text/padding size (see SIZES)
 *   showDot      small colored dot before the label
 *   ariaLabel    accessible name of the group
 *   className / style   extra classes / styles on the wrapper
 *
 * EXAMPLES
 *   Clickable: <FilterChips options={...} value={v} onChange={set} />
 *   View-only: <FilterChips options={...} variant="tinted" showDot size="sm" interactive={false} />
 *
 * TO CHANGE X, EDIT Y
 *   - Chip size / padding / text size -> SIZES below
 *   - Chip shape / shadow             -> CHIP_BASE below
 * ----------------------------------------------------------------------------
 */

import { withAlpha } from "@/utils/color";

const DEFAULT_ACTIVE_COLOR = "#059669";
const INACTIVE_TEXT = "#4b5563";

// ===== Shared chip shape =====
const CHIP_BASE = "inline-flex items-center gap-2 rounded-full shadow-sm";

// ===== Sizes (chip = outer pill, count = badge inside it) =====
const SIZES = {
    md: {
        chip: "px-4 py-1.5 text-sm",
        count: "px-2 py-px text-xs",
    },
    sm: {
        chip: "px-4 py-2 text-[0.65rem]",
        count: "min-w-5 justify-center px-1.5 py-px text-[0.55rem]",
    },
};

export default function FilterChips({
    options,
    value,
    onChange,
    interactive = true,
    activeColor = DEFAULT_ACTIVE_COLOR,
    activeTextColor = "#ffffff",
    variant = "solid",
    size = "md",
    showDot = false,
    ariaLabel = "Filter",
    className = "",
    style,
}: any) {
    const sizeClasses = SIZES[size] ?? SIZES.md;
    const chipClasses = `${CHIP_BASE} ${sizeClasses.chip}`;

    return (
        <div
            role={interactive ? "tablist" : "group"}
            aria-label={ariaLabel}
            className={`flex flex-wrap items-center gap-2.5 ${className}`}
            style={style}
        >
            {options.map((option) => {
                const isActive = interactive && option.id === value;
                const color = option.color ?? activeColor;
                const hasCount = option.count !== undefined && option.count !== null;

                // ---- Chip look ------------------------------------------------------
                const chipStyle =
                    variant === "tinted"
                        ? {
                            background: withAlpha(color, isActive ? 0.2 : 0.1),
                            border: `1px solid ${withAlpha(color, isActive ? 0.8 : 0.25)}`,
                            color,
                            fontWeight: 700,
                        }
                        : isActive
                            ? {
                                background: color,
                                border: "1px solid transparent",
                                color: activeTextColor,
                                fontWeight: 700,
                            }
                            : {
                                background: "#ffffff",
                                border: "1px solid transparent",
                                color: INACTIVE_TEXT,
                                fontWeight: 500,
                            };

                // ---- Count badge look -----------------------------------------------
                const countStyle =
                    variant === "tinted"
                        ? { background: color, color: "#ffffff" }
                        : isActive
                            ? { background: "rgba(255,255,255,0.25)", color: activeTextColor }
                            : { background: "#f3f4f6", color: "#6b7280" };

                // ---- Chip content (same for button and view-only) --------------------
                const content = (
                    <>
                        {showDot && (
                            <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ background: color }}
                                aria-hidden="true"
                            />
                        )}
                        {option.label}
                        {hasCount && (
                            <span
                                className={`inline-flex items-center rounded-full font-bold ${sizeClasses.count}`}
                                style={countStyle}
                            >
                                {option.count}
                            </span>
                        )}
                    </>
                );

                // ---- View-only: a plain label, nothing to click ----------------------
                if (!interactive) {
                    return (
                        <span key={option.id} className={chipClasses} style={chipStyle}>
                            {content}
                        </span>
                    );
                }

                // ---- Clickable: a button with the grow/press animation ---------------
                return (
                    <button
                        key={option.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onChange?.(option.id)}
                        className={`clickable-grow ${chipClasses}`}
                        style={chipStyle}
                    >
                        {content}
                    </button>
                );
            })}
        </div>
    );
}