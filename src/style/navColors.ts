/**
 * Color presets for sidebar menus (and the status pages).
 * Set `color: "<key>"` on an item in config/navigation.config.js.
 *
 * Each preset is built by createColor([r, g, b], tintAlpha) and provides:
 *  - main  solid color: sliding bar, active text and icon
 *  - text  same as main (kept separate so text can be changed on its own)
 *  - tint  very light background of the active row
 *  - soft  background of the active icon box
 *  - alpha(a)  the same color at any opacity, e.g. alpha(0.3)
 *
 * Values are plain colors applied as inline styles (not Tailwind classes),
 * so they work regardless of what Tailwind generates.
 */
function createColor([r, g, b], tintAlpha) {
    const alpha = (a) => `rgba(${r}, ${g}, ${b}, ${a})`;
    const main = `rgb(${r}, ${g}, ${b})`;

    return { main, text: main, tint: alpha(tintAlpha), soft: alpha(0.15), alpha };
}

export const NAV_COLORS = {
    brand: createColor([16, 185, 129], 0.08), // Home
    orange: createColor([249, 115, 22], 0.08), // Announcements, Talent Development, Our Leaders
    pink: createColor([236, 72, 153], 0.08), // Birthdays
    indigo: createColor([99, 102, 241], 0.07), // HR Services
    cyan: createColor([6, 182, 212], 0.08), // Forms
    violet: createColor([139, 92, 246], 0.08), // Code of Conduct
    blue: createColor([59, 130, 246], 0.08), // Careers
    rose: createColor([244, 63, 94], 0.08), // Not Found page
};

const DEFAULT_COLOR = "brand";

/** Returns the color set for a key, falling back to the default. */
export function getNavColor(key) {
    return NAV_COLORS[key] ?? NAV_COLORS[DEFAULT_COLOR];
}