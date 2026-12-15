/**
 * animations.js
 * ---------------------------------------------------------------
 * PURPOSE: Named animation presets. Each value is a CSS class defined
 * in style/theme.css. Pass them wherever a className is accepted, so
 * pages don't have to remember the class names.
 *
 * USAGE:  <ProfileAvatar name="Sarah" className={ANIMATION.TILT} />
 *         Combine with other classes: cn(ANIMATION.TILT, "shadow-md")
 *
 * GROUPS
 *  - Hover / press   : clickable effects for buttons, cards, menus
 *  - Loops           : run forever (icons, badges, avatars)
 *  - Enter / exit    : play once when something appears or closes
 *  - Careers         : used by features/careers
 *
 * TO ADD ONE: create the class in theme.css, then add a line here.
 * (Keep the class names written out in full so Tailwind finds them.)
 * ---------------------------------------------------------------
 */
export const ANIMATION = Object.freeze({
    NONE: "",

    // ===== Hover / press =====
    CLICKABLE_SLIDE: "clickable-slide", // moves right on hover (cards, menus)
    CLICKABLE_GROW: "clickable-grow",   // scales up on hover (buttons)
    HOVER_LIFT: "hover-lift",           // moves up on hover (non-clickable cards)

    // ===== Loops (run forever) =====
    TILT: "tilt-loop",           // rotates 0 -> 10deg -> 0
    PULSE: "pulse-loop",         // grows then shrinks (--pulse-scale, --pulse-duration)
    FLOAT: "float-loop",         // goes up and down (--float-duration)
    LIVE_FLICKER: "live-flicker", // flickering "Live" light

    // ===== Enter (play once) =====
    FADE_IN: "fade-in",       // fades in
    POP_IN: "pop-in",         // pops out with a small overshoot
    TAB_POP: "tab-pop",       // content pops up when a tab changes
    DOMINO_POP: "domino-pop", // cards pop one after another (--domino-index)
    MODAL_POP: "modal-pop",   // popup pops out
    PAGE_POP: "page-pop",     // whole page pops in on route change

    // ===== Exit (play once) =====
    MODAL_POP_OUT: "modal-pop-out", // popup shrinks away
    FADE_OUT: "fade-out",           // fades out (popup backdrop)
});