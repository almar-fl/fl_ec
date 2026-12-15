/*
 * JobTag.jsx
 * ------------------------------------------------------------------
 * Small rounded tag with an icon: location, job type, level, salary.
 * Colors come from an "accent" object (see makeAccent in careers.config.js).
 *
 * Props: icon, label, accent, bold (default true; the gray location /
 * salary tags use bold={false}).
 * ------------------------------------------------------------------
 */

export default function JobTag({ icon: Icon, label, accent, bold = true }) {
    return (
        <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.6rem] leading-none"
            style={{
                background: accent.soft,
                color: accent.text,
                border: `1px solid ${accent.border}`,
                fontWeight: bold ? 700 : 500,
            }}
        >
            {Icon && <Icon className="h-2.5 w-2.5 shrink-0" strokeWidth={2} />}
            {label}
        </span>
    );
}