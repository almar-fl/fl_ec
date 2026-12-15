/**
 * InfoRow.jsx
 * ---------------------------------------------------------------
 * PURPOSE: One line of popup details: [icon] text (email, office...).
 * PROPS: icon (lucide component), color (icon color), children (text)
 * ---------------------------------------------------------------
 */
export default function InfoRow({ icon: Icon, color, children }) {
    return (
        <p className="flex items-center gap-3 break-all text-slate-600">
            <Icon className="size-4 shrink-0" style={{ color }} aria-hidden="true" />
            {children}
        </p>
    );
}