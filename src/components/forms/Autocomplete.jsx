/**
 * Autocomplete.jsx
 * ----------------------------------------------------------------------------
 * Reusable dropdown you can TYPE in to filter the options (people, rooms,
 * departments... any list that can get long).
 * Import with: import Autocomplete from "@/components/forms/Autocomplete";
 *
 * KEYBOARD: ArrowUp / ArrowDown move, Enter picks, Esc closes (without
 * closing a pop-up it sits in), Tab closes.
 *
 * PROPS
 *   options        [{ value, label, description?, disabled? }]
 *                    description -> small gray text under the label in the list
 *                    (it is also searched)
 *   value          the selected option's value ("" = nothing selected)
 *   onChange       (newValue: string) => void   ("" when cleared)
 *   placeholder    shown when nothing is selected (default "Search...")
 *   noResultsText  shown when the search matches nothing (default "No results")
 *   maxResults     show at most this many matches (default: all)
 *   clearable      true -> an X button clears the selection
 *   label, optional, required, hint, error, disabled   same as InputField
 *   size           "md" (default, form size) | "sm" (compact)
 *   accentColor    focus ring + highlighted option color (default green)
 *   id, className
 *
 * EXAMPLE
 *   <Autocomplete
 *       label="Department"
 *       value={dept}
 *       onChange={setDept}
 *       options={DEPARTMENTS.map((d) => ({ value: d.id, label: d.label }))}
 *       clearable
 *   />
 *
 * TO CHANGE X, EDIT Y
 *   - How matching works  -> the `filtered` line below
 *   - List height         -> the max-h-60 on the <ul>
 *   - List look           -> the style on the <ul> and <li>
 *   - Field size / focus  -> fieldStyles.js / `field-control` in theme.css
 * ----------------------------------------------------------------------------
 */

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import useDropdown from "@/hooks/useDropdown";
import { withAlpha } from "@/utils/color";
import FieldWrapper from "./FieldWrapper";
import { DEFAULT_ACCENT, FIELD_RIGHT_PADDING, FIELD_SIZES } from "./fieldStyles";

export default function Autocomplete({
    id,
    label,
    options,
    value,
    onChange,
    placeholder = "Search...",
    noResultsText = "No results",
    maxResults,
    clearable = false,
    optional = false,
    required = false,
    hint,
    error,
    disabled = false,
    size = "md",
    accentColor = DEFAULT_ACCENT,
    className = "",
}) {
    const autoId = useId();
    const fieldId = id ?? autoId;
    const listId = `${fieldId}-list`;
    const describedBy = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined;

    const { open, setOpen, ref } = useDropdown();
    const [query, setQuery] = useState("");
    const [active, setActive] = useState(0);
    const listRef = useRef(null);

    const selected = options.find((option) => option.value === value);

    // Options matching what was typed (label + description)
    const filtered = useMemo(() => {
        const text = query.trim().toLowerCase();
        const list = text
            ? options.filter((o) => `${o.label} ${o.description ?? ""}`.toLowerCase().includes(text))
            : options;
        return maxResults ? list.slice(0, maxResults) : list;
    }, [options, query, maxResults]);

    // Keep the highlighted option visible while using the arrow keys
    useEffect(() => {
        if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
    }, [active, open]);

    const openList = () => {
        if (disabled || open) return;
        setQuery("");
        setActive(Math.max(0, options.findIndex((o) => o.value === value)));
        setOpen(true);
    };

    const choose = (option) => {
        if (!option || option.disabled) return;
        onChange?.(option.value);
        setQuery("");
        setOpen(false);
    };

    const handleKeyDown = (event) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            if (!open) openList();
            else setActive((i) => Math.min(i + 1, filtered.length - 1));
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            if (!open) openList();
            else setActive((i) => Math.max(i - 1, 0));
        } else if (event.key === "Enter" && open) {
            event.preventDefault(); // do not submit the surrounding form
            choose(filtered[active]);
        } else if (event.key === "Escape" && open) {
            event.stopPropagation(); // close the list only, not the pop-up around it
            setOpen(false);
        } else if (event.key === "Tab") {
            setOpen(false);
        }
    };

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
            <div ref={ref} className="relative">
                <input
                    id={fieldId}
                    type="text"
                    role="combobox"
                    aria-expanded={open}
                    aria-controls={listId}
                    aria-autocomplete="list"
                    aria-activedescendant={open ? `${listId}-${active}` : undefined}
                    aria-invalid={error ? "true" : "false"}
                    aria-describedby={describedBy}
                    autoComplete="off"
                    disabled={disabled}
                    required={required}
                    value={open ? query : selected?.label ?? ""}
                    placeholder={open && selected ? selected.label : placeholder}
                    onFocus={openList}
                    onClick={openList}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setActive(0);
                        setOpen(true);
                    }}
                    onKeyDown={handleKeyDown}
                    className={`field-control ${FIELD_SIZES[size] ?? FIELD_SIZES.md}`}
                    style={{
                        "--field-accent": accentColor,
                        paddingRight: FIELD_RIGHT_PADDING[size] ?? FIELD_RIGHT_PADDING.md,
                    }}
                />

                {/* ---- Clear button / chevron ---- */}
                {clearable && selected && !open && !disabled ? (
                    <button
                        type="button"
                        aria-label="Clear selection"
                        onClick={() => onChange?.("")}
                        className="absolute right-3 top-1/2 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
                        style={{ color: "#9ca3af" }}
                    >
                        <X size={16} aria-hidden="true" />
                    </button>
                ) : (
                    <ChevronDown
                        size={size === "sm" ? 14 : 18}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 transition-transform duration-200"
                        style={{
                            color: "#9ca3af",
                            transform: `translateY(-50%) rotate(${open ? 180 : 0}deg)`,
                        }}
                    />
                )}

                {/* ---- Option list ---- */}
                {open && (
                    <ul
                        ref={listRef}
                        id={listId}
                        role="listbox"
                        className="absolute left-0 right-0 z-20 mt-2 max-h-60 overflow-y-auto rounded-2xl bg-white p-1.5"
                        style={{
                            border: "1px solid #eef0f3",
                            boxShadow: "0 12px 32px rgba(15, 23, 42, 0.16)",
                        }}
                    >
                        {filtered.length === 0 && (
                            <li className="px-4 py-3 text-sm" style={{ color: "#9ca3af" }}>
                                {noResultsText}
                            </li>
                        )}

                        {filtered.map((option, index) => {
                            const isSelected = option.value === value;
                            const isActive = index === active;
                            return (
                                <li
                                    key={option.value}
                                    id={`${listId}-${index}`}
                                    role="option"
                                    aria-selected={isSelected}
                                    aria-disabled={option.disabled || undefined}
                                    // mousedown (not click) so the input keeps focus
                                    onMouseDown={(event) => {
                                        event.preventDefault();
                                        choose(option);
                                    }}
                                    onMouseEnter={() => setActive(index)}
                                    className="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm"
                                    style={{
                                        background: isActive ? withAlpha(accentColor, 0.1) : "transparent",
                                        color: option.disabled ? "#c4c9d4" : isSelected ? accentColor : "#111827",
                                        fontWeight: isSelected ? 700 : 500,
                                        cursor: option.disabled ? "not-allowed" : "pointer",
                                    }}
                                >
                                    <span className="min-w-0">
                                        <span className="block truncate">{option.label}</span>
                                        {option.description && (
                                            <span
                                                className="block truncate text-xs font-normal"
                                                style={{ color: "#9ca3af" }}
                                            >
                                                {option.description}
                                            </span>
                                        )}
                                    </span>
                                    {isSelected && <Check size={16} aria-hidden="true" className="shrink-0" />}
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        </FieldWrapper>
    );
}