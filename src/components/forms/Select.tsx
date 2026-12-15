/**
 * Select.jsx
 * ----------------------------------------------------------------------------
 * Reusable dropdown for SHORT lists (rooms, status, type...). It is a native
 * <select> with the same look as InputField, so it works great on phones and
 * never gets clipped inside pop-ups. For long lists you want to search, use
 * Autocomplete instead.
 * Import with: import Select from "@/components/forms/Select";
 *
 * PROPS
 *   options      [{ value, label, disabled? }]
 *   value        the selected option's value ("" = nothing selected)
 *   onChange     (newValue: string) => void
 *   placeholder  shown while nothing is selected (adds a first, empty choice)
 *   label, optional, required, hint, error, disabled   same as InputField
 *   size         "md" (default, form size) | "sm" (compact, e.g. for filters)
 *   accentColor  focus ring color (default green)
 *   id, name, className
 *
 * EXAMPLE
 *   <Select
 *       label="Room"
 *       value={roomId}
 *       onChange={setRoomId}
 *       options={rooms.map((r) => ({ value: r.id, label: `${r.name} (cap. ${r.capacity})` }))}
 *   />
 *
 * TO CHANGE X, EDIT Y
 *   - Size / roundness -> FIELD_SIZES in fieldStyles.js
 *   - Border / focus   -> `field-control` in style/theme.css
 * ----------------------------------------------------------------------------
 */

import { useId } from "react";
import { ChevronDown } from "lucide-react";
import FieldWrapper from "./FieldWrapper";
import { DEFAULT_ACCENT, FIELD_RIGHT_PADDING, FIELD_SIZES } from "./fieldStyles";

export default function Select({
    id,
    label,
    options,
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
    className = "",
    ...rest
}: any) {
    const autoId = useId();
    const fieldId = id ?? autoId;
    const describedBy = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined;
    const isEmpty = !value;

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
                <select
                    id={fieldId}
                    value={value ?? ""}
                    onChange={(event) => onChange?.(event.target.value)}
                    disabled={disabled}
                    required={required}
                    aria-invalid={error ? "true" : "false"}
                    aria-describedby={describedBy}
                    className={`field-control cursor-pointer appearance-none ${FIELD_SIZES[size] ?? FIELD_SIZES.md}`}
                    style={{
                        "--field-accent": accentColor,
                        paddingRight: FIELD_RIGHT_PADDING[size] ?? FIELD_RIGHT_PADDING.md,
                        color: isEmpty ? "#b4bac4" : undefined,
                    }}
                    {...rest}
                >
                    {placeholder && <option value="">{placeholder}</option>}
                    {options.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}
                            disabled={option.disabled}
                            style={{ color: "#111827" }}
                        >
                            {option.label}
                        </option>
                    ))}
                </select>

                <ChevronDown
                    size={size === "sm" ? 14 : 18}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                    style={{ color: "#9ca3af" }}
                />
            </div>
        </FieldWrapper>
    );
}