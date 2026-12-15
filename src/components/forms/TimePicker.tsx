/**
 * TimePicker.jsx
 * ----------------------------------------------------------------------------
 * Reusable time field: looks like InputField, but is made of editable parts
 * (hour : minute AM/PM). Built on react-aria-components' TimeField
 * (https://react-spectrum.adobe.com/react-aria/TimeField.html).
 * Import with: import TimePicker from "@/components/forms/TimePicker";
 *
 * KEYBOARD: type digits, or use ArrowUp / ArrowDown to change the focused
 * part, ArrowLeft / ArrowRight (or Tab) to move between parts.
 *
 * PROPS
 *   value        "HH:mm" string, 24-hour ("09:00", "" = empty)
 *   onChange     (newValue: string) => void   (called when the time is complete,
 *                and with "" when it is cleared)
 *   label, optional, required, hint, error, disabled   same as InputField
 *   hourCycle    12 (default, "9:00 AM") | 24 ("09:00")
 *   size         "md" (default, form size) | "sm" (compact)
 *   accentColor  focused part / ring color (default green)
 *   id, className
 *
 * EXAMPLE
 *   <TimePicker label="Start Time" value={start} onChange={setStart} />
 *
 * TO CHANGE X, EDIT Y
 *   - Field size / roundness  -> FIELD_SIZES in fieldStyles.js
 *   - Focused part look       -> the style on <DateSegment> below
 *   - 12 / 24 hour            -> the hourCycle prop
 * ----------------------------------------------------------------------------
 */

import { useId } from "react";
import { Time } from "@internationalized/date";
import { DateInput, DateSegment, TimeField } from "react-aria-components";
import { Clock } from "lucide-react";
import { withAlpha } from "@/utils/color";
import FieldWrapper from "./FieldWrapper";
import { DEFAULT_ACCENT, FIELD_RIGHT_PADDING, FIELD_SIZES } from "./fieldStyles";

const ERROR_COLOR = "#ef4444";
const pad = (n) => String(n).padStart(2, "0");

// "09:00" <-> Time object (the library's time type)
const toTime = (text) => {
    if (!text) return null;
    const [hour, minute] = text.split(":").map(Number);
    return new Time(hour, minute);
};
const toText = (time) => (time ? `${pad(time.hour)}:${pad(time.minute)}` : "");

export default function TimePicker({
    id,
    label,
    value,
    onChange,
    optional = false,
    required = false,
    hint,
    error,
    disabled = false,
    hourCycle = 12,
    size = "md",
    accentColor = DEFAULT_ACCENT,
    className = "",
}: any) {
    const autoId = useId();
    const fieldId = id ?? autoId;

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
            <TimeField
                id={fieldId}
                aria-label={label ?? "Time"}
                value={toTime(value)}
                onChange={(time) => onChange?.(toText(time))}
                hourCycle={hourCycle}
                granularity="minute"
                isDisabled={disabled}
                isRequired={required}
                isInvalid={Boolean(error)}
                className="relative"
            >
                <DateInput
                    className={`flex items-center ${FIELD_SIZES[size] ?? FIELD_SIZES.md}`}
                    style={({ isFocusWithin, isInvalid }) => {
                        const ring = isInvalid ? ERROR_COLOR : accentColor;
                        return {
                            width: "100%",
                            background: disabled ? "#f9fafb" : "#ffffff",
                            color: "#111827",
                            border: `1px solid ${isInvalid ? ERROR_COLOR : isFocusWithin ? accentColor : "#e5e7eb"}`,
                            boxShadow: isFocusWithin ? `0 0 0 3px ${withAlpha(ring, 0.18)}` : "none",
                            paddingRight: FIELD_RIGHT_PADDING[size] ?? FIELD_RIGHT_PADDING.md,
                            transition: "border-color 150ms ease-out, box-shadow 150ms ease-out",
                        };
                    }}
                >
                    {(segment) => (
                        <DateSegment
                            segment={segment}
                            style={({ isFocused, isPlaceholder }) => ({
                                padding: "0 2px",
                                borderRadius: 6,
                                outline: "none",
                                caretColor: "transparent",
                                background: isFocused ? accentColor : "transparent",
                                color: isFocused ? "#ffffff" : isPlaceholder ? "#b4bac4" : undefined,
                            })}
                        />
                    )}
                </DateInput>

                <Clock
                    size={size === "sm" ? 16 : 18}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                    style={{ color: "#9ca3af" }}
                />
            </TimeField>
        </FieldWrapper>
    );
}