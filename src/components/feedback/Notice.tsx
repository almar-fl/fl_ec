/**
 * Notice.jsx
 * ----------------------------------------------------------------------------
 * A colored message box with an icon: the yellow "Check-in required" and the
 * blue "Your request will be submitted..." boxes, the green location strip,
 * or a red form error.
 * Import with: import Notice from "@/components/feedback/Notice";
 *
 * PROPS
 *   tone       "info" (default) | "warning" | "success" | "danger"
 *   icon       any icon element, e.g. <Timer size={18} />  (default: an info icon)
 *   size       "md" (default, roomy) | "sm" (compact one-liners)
 *   children   the text (you can use <strong> inside)
 *   className  extra classes
 *
 * EXAMPLE
 *   <Notice tone="warning" icon={<Timer size={18} />}>
 *       <strong>Check-in required:</strong> you have 15 minutes to check in.
 *   </Notice>
 *
 * TO CHANGE X, EDIT Y
 *   - Colors per tone  -> TONES below
 *   - Spacing / radius -> SIZES below
 * ----------------------------------------------------------------------------
 */

import { Info } from "lucide-react";

const TONES = {
    info: { background: "#f0f9ff", border: "#bae6fd", text: "#075985", icon: "#0ea5e9" },
    warning: { background: "#fffbeb", border: "#fde68a", text: "#92400e", icon: "#d97706" },
    success: { background: "#ecfdf5", border: "#d1fae5", text: "#047857", icon: "#10b981" },
    danger: { background: "#fef2f2", border: "#fecaca", text: "#991b1b", icon: "#ef4444" },
};

const SIZES = {
    md: "gap-3 rounded-3xl px-5 py-4 text-sm leading-relaxed",
    sm: "gap-2.5 rounded-2xl px-4 py-2.5 text-xs",
};

export default function Notice({ tone = "info", icon, size = "md", children, className = "" }: any) {
    const look = TONES[tone] ?? TONES.info;

    return (
        <div
            role={tone === "danger" ? "alert" : undefined}
            className={`flex items-start ${SIZES[size] ?? SIZES.md} ${className}`}
            style={{
                background: look.background,
                border: `1px solid ${look.border}`,
                color: look.text,
            }}
        >
            <span className="mt-0.5 shrink-0" style={{ color: look.icon }} aria-hidden="true">
                {icon ?? <Info size={size === "sm" ? 14 : 18} />}
            </span>
            <div className="min-w-0 flex-1">{children}</div>
        </div>
    );
}