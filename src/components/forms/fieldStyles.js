/**
 * fieldStyles.js
 * ----------------------------------------------------------------------------
 * Sizes and default color shared by InputField, Select and Autocomplete.
 * The border / focus / error look is the `field-control` class in theme.css.
 *
 * TO CHANGE X, EDIT Y
 *   - Field height / roundness / text size -> FIELD_SIZES ("md" = form, "sm" = compact)
 *   - Default focus color                  -> DEFAULT_ACCENT
 * ----------------------------------------------------------------------------
 */

export const DEFAULT_ACCENT = "#059669";

export const FIELD_SIZES = {
    md: "rounded-3xl px-5 py-4 text-base",
    sm: "rounded-2xl px-4 py-2.5 text-sm",
};

// Right padding that leaves room for the chevron / clear button
export const FIELD_RIGHT_PADDING = { md: "3.25rem", sm: "2.5rem" };