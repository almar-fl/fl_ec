/**
 * FormCard.jsx
 * ----------------------------------------------------------------------------
 * One downloadable form: tinted icon, title, one-line description, category
 * badge, file size and date, and a download icon on the right.
 *
 * ANIMATIONS
 *   - Whole card:      hover="grow" (softer `card-grow`, see theme.css)
 *   - Download icon:   its own `clickable-grow` (same as the Button component):
 *                      grows on hover, shrinks while pressed
 * The color comes from the form's department (see forms.data.js).
 *
 * PROPS
 *   form        one object from forms.data.js
 *   onDownload  (form) => void
 *   index       position in the list (used for the pop-in delay)
 *
 * TO CHANGE X, EDIT Y
 *   - A department's color      -> FORM_CATEGORIES in data/forms.data.js
 *   - Add a new icon choice     -> import it and add it to FORM_ICONS
 *   - Card grow amount          -> `card-grow` in theme.css
 *   - Download icon grow amount -> `clickable-grow` in theme.css
 * ----------------------------------------------------------------------------
 */

import {
    Download,
    FileBadge,
    FileCheck,
    FileClock,
    FileEdit,
    FileSpreadsheet,
    FileText,
} from "lucide-react";
import Card from "@/components/layout/Card";
import { getCategoryColor } from "@/features/forms/data/forms.data";
import { withAlpha } from "@/utils/color";

// Icon names used in forms.data.js -> real icon components
const FORM_ICONS = {
    FileText,
    FileCheck,
    FileBadge,
    FileEdit,
    FileClock,
    FileSpreadsheet,
};

export default function FormCard({ form, onDownload, index = 0 }) {
    const Icon = FORM_ICONS[form.icon] ?? FileText;
    const color = getCategoryColor(form.category);

    const download = () => onDownload?.(form);

    // Keyboard support for role="button": Enter or Space downloads
    const handleKeyDown = (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            download();
        }
    };

    return (
        <Card
            role="button"
            tabIndex={0}
            hover="grow"
            padded={false}
            onClick={download}
            onKeyDown={handleKeyDown}
            aria-label={`Download ${form.title}`}
            className="domino-pop cursor-pointer text-left"
            style={{ "--domino-index": index }}
        >
            <div className="flex items-center gap-4 p-4">
                {/* ---- File icon ---- */}
                <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                    style={{ background: withAlpha(color, 0.1), color }}
                >
                    <Icon size={20} aria-hidden="true" />
                </span>

                {/* ---- Text (min-w-0 lets the description truncate) ---- */}
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold" style={{ color: "#111827" }}>
                        {form.title}
                    </p>
                    <p className="truncate text-base" style={{ color: "#9ca3af" }}>
                        {form.description}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span
                            className="rounded-full px-2 py-px text-[0.6rem] font-bold"
                            style={{ background: withAlpha(color, 0.12), color }}
                        >
                            {form.category}
                        </span>
                        <span className="text-xs" style={{ color: "#6b7280" }}>
                            {form.size} · {form.updated}
                        </span>
                    </div>
                </div>

                {/* ---- Download icon: has its own button animation ---- */}
                <span
                    className="clickable-grow flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl"
                    style={{ background: withAlpha(color, 0.1), color }}
                    aria-hidden="true"
                >
                    <Download size={16} />
                </span>
            </div>
        </Card>
    );
}