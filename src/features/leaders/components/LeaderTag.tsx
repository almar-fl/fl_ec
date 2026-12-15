/*
 * LeaderTag.jsx
 * ------------------------------------------------------------------
 * Small rounded tag (department name, years). Colors come from an
 * "accent" object (see makeAccent in leaders.config.js).
 *
 * Props: label, accent, icon (optional)
 * ------------------------------------------------------------------
 */

export default function LeaderTag({ label, accent, icon: Icon }: any) {
    return (
        <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.6rem] font-bold leading-none"
            style={{
                background: accent.soft,
                color: accent.text,
                border: `1px solid ${accent.border}`,
            }}
        >
            {Icon && <Icon className="h-2.5 w-2.5 shrink-0" strokeWidth={2} />}
            {label}
        </span>
    );
}