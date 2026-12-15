/**
 * InputField.jsx
 * ----------------------------------------------------------------------------
 * Reusable form input with a label, hint and error. One component for every
 * data type; `type` decides which kind of input it is.
 * Import with: import InputField from "@/components/forms/InputField";
 *
 * PROPS
 *   type         "text" (varchar, default) | "number" | "date" | "time" |
 *                "textarea" | any other HTML type ("email", "password", "tel"...)
 *   label        text above the field
 *   value        current value. Always a STRING:
 *                  date   -> "2026-10-19"   (YYYY-MM-DD)
 *                  time   -> "09:00"        (HH:mm, 24-hour)
 *                  number -> "20"           (convert with Number() when you save)
 *   onChange     (newValue: string) => void
 *   placeholder  text shown when empty
 *   optional     shows "(optional)" after the label
 *   required     shows a red * and the HTML required attribute
 *   hint         small gray text under the field
 *   error        small red text under the field; turns the border red
 *   disabled     true -> gray, not editable
 *   size         "md" (default, form size) | "sm" (compact)
 *   accentColor  focus ring color (default green)
 *   icon         optional icon node shown at the left (not for textarea)
 *   rows         height of a textarea, in lines (default 3)
 *   id, name, className
 *   ...rest      passed to the <input>: min, max, step, maxLength, autoComplete...
 *
 * EXAMPLES
 *   <InputField label="Meeting Title" value={t} onChange={setT} placeholder="e.g. Q3 Review" />
 *   <InputField type="date" label="Date" value={d} onChange={setD} min="2026-10-19" />
 *   <InputField type="time" label="Start Time" value={s} onChange={setS} step={900} />
 *   <InputField type="number" label="Attendees" value={n} onChange={setN} min={1} max={20} />
 *   <InputField type="textarea" label="Notes" optional value={x} onChange={setX} />
 *
 * Date and time boxes show in the user's browser format (10/19/2026, 9:00 AM)
 * but always give you the standard values above.
 *
 * TO CHANGE X, EDIT Y
 *   - Size / roundness  -> FIELD_SIZES in fieldStyles.js
 *   - Border / focus    -> `field-control` in style/theme.css
 *   - Label / hint look -> FieldWrapper.jsx
 * ----------------------------------------------------------------------------
 */

import { useId } from "react";
import FieldWrapper from "./FieldWrapper";
import { DEFAULT_ACCENT, FIELD_SIZES } from "./fieldStyles";

export default function InputField({
    id,
    label,
    type = "text",
    value,
    onChange,
    placeholder,
    optional = false,
    required = false,
    hint,
    error,
    disabled = false,
    size = "md",
    accentColor = DEFAULT_ACCENT,
    icon,
    rows = 3,
    className = "",
    ...rest
}: any) {
    const autoId = useId();
    const fieldId = id ?? autoId;
    const isTextarea = type === "textarea";
    const describedBy = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined;

    const controlProps: any = {
        id: fieldId,
        value: value ?? "",
        onChange: (event) => onChange?.(event.target.value),
        placeholder,
        disabled,
        required,
        "aria-invalid": error ? "true" : "false",
        "aria-describedby": describedBy,
        style: {
            "--field-accent": accentColor,
            ...(icon && !isTextarea ? { paddingLeft: "3rem" } : null),
        },
        ...rest,
    };

    const controlClasses = `field-control ${FIELD_SIZES[size] ?? FIELD_SIZES.md}`;

    return (
        <FieldWrapper
            id={fieldId}
            label={label}
            optional={optional}
            required={required}
            hint={hint}
            error={error}
            className={className}
        >
            <div className="relative">
                {icon && !isTextarea && (
                    <span
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
                        style={{ color: "#9ca3af" }}
                        aria-hidden="true"
                    >
                        {icon}
                    </span>
                )}

                {isTextarea ? (
                    <textarea rows={rows} className={`${controlClasses} resize-none`} {...controlProps} />
                ) : (
                    <input type={type} className={`${controlClasses} min-w-0`} {...controlProps} />
                )}
            </div>
        </FieldWrapper>
    );
}