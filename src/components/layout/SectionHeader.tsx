/**
 * SectionHeader.jsx
 * ---------------------------------------------------------------
 * PURPOSE: The heading row that sits above each Home section:
 *   [icon] Title  [accessory]                    [action]
 *          subtitle
 *
 * PROPS
 *  - icon      : a lucide-react icon component (e.g. Megaphone)
 *  - color     : icon color (inline style, e.g. "#10b981")
 *  - title     : main heading text
 *  - subtitle  : optional small grey text under the title
 *  - accessory : optional node right after the title (emoji, mascot image, badge)
 *  - action    : optional node pinned to the right ("View all ->" link, badge)
 *
 * RESPONSIVE
 *  - Title is text-xl on phones and text-2xl from sm (640px).
 *
 * TO CHANGE X, EDIT Y
 *  - Title size -> "text-xl sm:text-2xl" on the <h2> below
 * ---------------------------------------------------------------
 */
import { cn } from "@/utils/cn";

export default function SectionHeader({
    icon: Icon,
    color,
    title,
    subtitle,
    accessory,
    action,
    className,
}: any) {
    return (
        <div className={cn("flex items-center justify-between gap-3", className)}>
            {/* Left side: icon + title block */}
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                {Icon && (
                    <Icon className="size-5 shrink-0" style={{ color }} aria-hidden="true" />
                )}
                <div className="min-w-0">
                    <h2 className="flex items-center gap-2 text-[1.375rem] font-bold text-slate-900 sm:text-[1.625rem]">
                        {title}
                        {accessory}
                    </h2>
                    {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
                </div>
            </div>

            {/* Right side: optional action */}
            {action && <div className="shrink-0">{action}</div>}
        </div>
    );
}