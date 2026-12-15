/**
 * TonePill.jsx
 * ---------------------------------------------------------------
 * PURPOSE: Small rounded label ("POLICY", "NEW", "6 new joiners").
 *
 * PROPS
 *  - tone  : name from config/tones.js
 *  - solid : true -> filled color + white text; false -> soft tint + colored text
 *  - large : true -> bigger pill (used in the popups for the department)
 *
 * TO CHANGE X, EDIT Y
 *  - Normal size -> SIZES.normal below
 *  - Large size  -> SIZES.large below
 *  (Sizes are inline styles so they always apply.)
 * ---------------------------------------------------------------
 */
import { getTone } from "../config/tones";

const SIZES = {
    normal: { fontSize: "0.6rem", padding: "0.125rem 0.625rem" },
    large: { fontSize: "0.78rem", padding: "0.2rem 0.8rem" },
};

export default function TonePill({
    tone = "brand",
    solid = false,
    large = false,
    children,
    className = "",
}) {
    const t = getTone(tone);
    return (
        <span
            className={`inline-flex items-center rounded-full font-bold uppercase tracking-wide ${className}`}
            style={{
                ...(large ? SIZES.large : SIZES.normal),
                background: solid ? t.main : t.soft,
                color: solid ? "#fff" : t.main,
            }}
        >
            {children}
        </span>
    );
}