/**
 * tones.js
 * ---------------------------------------------------------------
 * PURPOSE: Maps a tone name ("brand", "orange"...) to real colors.
 * Colors are applied as INLINE STYLES so they always render.
 *
 * SHADES (every tone has all of them)
 *  main / soft / fade / glow  -> general use
 *  deep / deepFade / tint     -> darker shades used by the popups
 *
 * TO CHANGE X, EDIT Y
 *  - A color    -> its rgb numbers in TONES
 *  - A new tone -> add a line to TONES
 *  - Popup darkness -> the 0.8 in darken()
 * ---------------------------------------------------------------
 */
const darken = (v) => Math.round(v * 0.8);

const make = (r, g, b) => ({
    main: `rgb(${r}, ${g}, ${b})`,
    soft: `rgba(${r}, ${g}, ${b}, 0.12)`,
    fade: `rgba(${r}, ${g}, ${b}, 0.7)`,
    glow: `rgba(${r}, ${g}, ${b}, 0.3)`,
    deep: `rgb(${darken(r)}, ${darken(g)}, ${darken(b)})`,
    deepFade: `rgba(${darken(r)}, ${darken(g)}, ${darken(b)}, 0.78)`,
    tint: `rgba(${r}, ${g}, ${b}, 0.16)`,
});

export const TONES = {
    brand: make(16, 185, 129),
    emerald: make(5, 150, 105),
    orange: make(249, 115, 22),
    blue: make(59, 130, 246),
    violet: make(139, 92, 246),
    pink: make(236, 72, 153),
    yellow: make(234, 179, 8),
};

/** Safe lookup: unknown names fall back to "brand". */
export const getTone = (name) => TONES[name] ?? TONES.brand;