/**
 * DatePicker.jsx
 * ----------------------------------------------------------------------------
 * Reusable date field. It looks like InputField and opens a calendar card
 * built with the react-day-picker library (https://daypicker.dev).
 * Import with: import DatePicker from "@/components/forms/DatePicker";
 *
 * PROPS
 *   value         "YYYY-MM-DD" string ("" = nothing selected)
 *   onChange      (newValue: string) => void   ("" when cleared)
 *   label, optional, required, hint, error, disabled   same as InputField
 *   placeholder   shown when empty (default "Select a date")
 *   min, max      "YYYY-MM-DD" limits; days outside are disabled
 *   clearable     true -> a "Clear" button under the calendar
 *   shortcuts     true (default) -> "Today" button under the calendar
 *   placement     "inline"  (default) -> the calendar pushes the content below
 *                                        down; best inside pop-ups / scroll areas
 *                 "popover" -> the calendar floats over the content below
 *   size          "md" (default, form size) | "sm" (compact)
 *   accentColor   selected day / focus color (default green)
 *   name          adds a hidden input so a plain <form> can read the value
 *   id, className
 *
 * EXAMPLE
 *   <DatePicker label="Date" value={date} onChange={setDate} min={toDateKey()} />
 *
 * TO CHANGE X, EDIT Y
 *   - Date text in the field   -> formatShortDate in utils/date.js
 *   - Calendar colors / size   -> the --rdp-* variables in `calendarVars` below
 *                                 (full list: daypicker.dev/docs/styling)
 *   - Week starts on Monday    -> add weekStartsOn={1} to <DayPicker>
 *   - Field size / focus look  -> fieldStyles.js / `field-control` in theme.css
 * ----------------------------------------------------------------------------
 */

import { useId, useRef } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { CalendarDays, ChevronDown } from "lucide-react";
import useDropdown from "@/hooks/useDropdown";
import { withAlpha } from "@/utils/color";
import { formatShortDate, makeDateKey, parseDateKey, toDateKey } from "@/utils/date";
import FieldWrapper from "./FieldWrapper";
import { DEFAULT_ACCENT, FIELD_RIGHT_PADDING, FIELD_SIZES } from "./fieldStyles";

// "2026-10-19" <-> local Date (the library works with Date objects)
const keyToDate = (key) => {
    const { year, month, day } = parseDateKey(key);
    return new Date(year, month, day);
};
const dateToKey = (date) => makeDateKey(date.getFullYear(), date.getMonth(), date.getDate());

export default function DatePicker({
    id,
    name,
    label,
    value,
    onChange,
    placeholder = "Select a date",
    min,
    max,
    clearable = false,
    shortcuts = true,
    placement = "inline",
    optional = false,
    required = false,
    hint,
    error,
    disabled = false,
    size = "md",
    accentColor = DEFAULT_ACCENT,
    className = "",
}: any) {
    const autoId = useId();
    const fieldId = id ?? autoId;
    const describedBy = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined;

    const { open, setOpen, ref } = useDropdown();
    const triggerRef = useRef(null);

    const selected = value ? keyToDate(value) : undefined;
    const disabledDays = [
        ...(min ? [{ before: keyToDate(min) }] : []),
        ...(max ? [{ after: keyToDate(max) }] : []),
    ];

    const pick = (key) => {
        onChange?.(key);
        setOpen(false);
        triggerRef.current?.focus();
    };

    const handleKeyDown = (event) => {
        if (event.key === "Escape" && open) {
            event.stopPropagation(); // close the calendar only, not the pop-up around it
            setOpen(false);
            triggerRef.current?.focus();
        }
    };

    // Colors of the library's calendar (CSS variables of react-day-picker)
    const calendarVars = {
        "--rdp-accent-color": accentColor,
        "--rdp-accent-background-color": withAlpha(accentColor, 0.12),
        "--rdp-day-height": "2.5rem",
        "--rdp-day-width": "2.5rem",
    };

    const today = toDateKey();
    const todayDisabled = (min && today < min) || (max && today > max);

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
            <div ref={ref} className="relative" onKeyDown={handleKeyDown}>
                {name && <input type="hidden" name={name} value={value ?? ""} />}

                {/* ===== The field ===== */}
                <button
                    ref={triggerRef}
                    id={fieldId}
                    type="button"
                    onClick={() => !disabled && setOpen(!open)}
                    disabled={disabled}
                    aria-haspopup="dialog"
                    aria-expanded={open}
                    aria-invalid={error ? "true" : "false"}
                    aria-describedby={describedBy}
                    className={`field-control flex cursor-pointer items-center gap-3 text-left ${FIELD_SIZES[size] ?? FIELD_SIZES.md}`}
                    style={{
                        "--field-accent": accentColor,
                        paddingRight: FIELD_RIGHT_PADDING[size] ?? FIELD_RIGHT_PADDING.md,
                        ...(open ? { borderColor: accentColor } : null),
                    }}
                >
                    <CalendarDays
                        size={size === "sm" ? 16 : 18}
                        aria-hidden="true"
                        className="shrink-0"
                        style={{ color: value ? accentColor : "#9ca3af" }}
                    />
                    <span className="min-w-0 flex-1 truncate" style={{ color: value ? undefined : "#b4bac4" }}>
                        {value ? formatShortDate(value) : placeholder}
                    </span>
                </button>
                <ChevronDown
                    size={size === "sm" ? 14 : 18}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 transition-transform duration-200"
                    style={{
                        color: "#9ca3af",
                        transform: `translateY(-50%) rotate(${open ? 180 : 0}deg)`,
                    }}
                />

                {/* ===== Calendar card ===== */}
                {open && (
                    <div
                        role="dialog"
                        aria-label="Choose a date"
                        className={`tab-pop mt-2 flex flex-col items-center rounded-3xl bg-white p-4 ${placement === "popover" ? "absolute left-0 right-0 z-20" : ""
                            }`}
                        style={{
                            border: "1px solid #eef0f3",
                            boxShadow: "0 12px 32px rgba(15, 23, 42, 0.12)",
                            ...calendarVars,
                        }}
                    >
                        <DayPicker
                            mode="single"
                            selected={selected}
                            onSelect={(date) => date && pick(dateToKey(date))}
                            defaultMonth={selected ?? new Date()}
                            disabled={disabledDays}
                            showOutsideDays
                        />

                        {(shortcuts || (clearable && value)) && (
                            <div
                                className="mt-2 flex w-full items-center justify-between gap-2 pt-3"
                                style={{ borderTop: "1px solid #f3f4f6" }}
                            >
                                {shortcuts ? (
                                    <button
                                        type="button"
                                        disabled={todayDisabled}
                                        onClick={() => pick(today)}
                                        className="clickable-grow cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-40"
                                        style={{ background: withAlpha(accentColor, 0.1), color: accentColor }}
                                    >
                                        Today
                                    </button>
                                ) : (
                                    <span />
                                )}
                                {clearable && value && (
                                    <button
                                        type="button"
                                        onClick={() => pick("")}
                                        className="cursor-pointer text-xs font-bold"
                                        style={{ color: "#6b7280" }}
                                    >
                                        Clear
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </FieldWrapper>
    );
}