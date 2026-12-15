import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { AlertCircle, Check, ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";

const BASE_FIELD =
    "w-full px-4 py-3 rounded-2xl bg-white border-[1.5px] border-gray-200 text-[0.9rem] text-slate-900 outline-none transition-all placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed";
const ERROR_FIELD = "border-red-500 focus:border-red-500 focus:ring-red-500/15";

export interface ECFieldProps {
    label?: string;
    error?: string;
    hint?: string;
    htmlFor?: string;
    children: ReactNode;
}

export function ECField({ label, error, hint, htmlFor, children }: ECFieldProps) {
    return (
        <div>
            {label && (
                <label htmlFor={htmlFor} className="block mb-1.5 text-[0.82rem] font-semibold text-gray-700">
                    {label}
                </label>
            )}
            {children}
            {error ? (
                <div className="flex items-center gap-1.5 mt-1.5 text-xs text-red-500">
                    <AlertCircle size={12} />
                    {error}
                </div>
            ) : hint ? (
                <div className="mt-1.5 text-xs text-gray-400">{hint}</div>
            ) : null}
        </div>
    );
}

export interface ECInputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    hint?: string;
    icon?: ReactNode;
}

export function ECInput({ label, error, hint, icon, className, id, ...props }: ECInputProps) {
    const autoId = useId();
    const fieldId = id ?? autoId;
    return (
        <ECField label={label} error={error} hint={hint} htmlFor={fieldId}>
            <div className="relative">
                {icon && (
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                        {icon}
                    </span>
                )}
                <input
                    id={fieldId}
                    aria-invalid={!!error}
                    className={cn(BASE_FIELD, icon && "pl-10", error && ERROR_FIELD, className)}
                    {...props}
                />
            </div>
        </ECField>
    );
}

export interface ECTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

export function ECTextarea({ label, error, className, id, ...props }: ECTextareaProps) {
    const autoId = useId();
    const fieldId = id ?? autoId;
    return (
        <ECField label={label} error={error} htmlFor={fieldId}>
            <textarea
                id={fieldId}
                rows={3}
                className={cn(BASE_FIELD, "resize-none", error && ERROR_FIELD, className)}
                {...props}
            />
        </ECField>
    );
}

export interface ECSelectOption {
    value: string;
    label: string;
}

export interface ECSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    options?: ECSelectOption[];
}

export function ECSelect({ label, options = [], className, id, ...props }: ECSelectProps) {
    const autoId = useId();
    const fieldId = id ?? autoId;
    return (
        <ECField label={label} htmlFor={fieldId}>
            <div className="relative">
                <select
                    id={fieldId}
                    className={cn(BASE_FIELD, "appearance-none pr-10", className)}
                    {...props}
                >
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
                <ChevronDown
                    size={14}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
            </div>
        </ECField>
    );
}

export interface ECToggleProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    disabled?: boolean;
}

export function ECSwitch({ checked, onChange, label, disabled }: ECToggleProps) {
    return (
        <label className={cn("inline-flex items-center gap-3", disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer")}>
            <button
                type="button"
                role="switch"
                aria-checked={checked}
                disabled={disabled}
                onClick={() => onChange(!checked)}
                className={cn(
                    "relative w-11 h-6 rounded-full shrink-0 transition-colors outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30",
                    checked ? "bg-emerald-600" : "bg-gray-200"
                )}
            >
                <span
                    className={cn(
                        "absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.25)] transition-transform duration-200 ease-out",
                        checked && "translate-x-5"
                    )}
                />
            </button>
            {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
        </label>
    );
}

export function ECCheckbox({ checked, onChange, label, disabled }: ECToggleProps) {
    return (
        <label className={cn("inline-flex items-center gap-3", disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer")}>
            <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                disabled={disabled}
                onClick={() => onChange(!checked)}
                className={cn(
                    "w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all active:scale-90 outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30",
                    checked ? "bg-emerald-600 border-emerald-600" : "bg-white border-gray-300"
                )}
            >
                {checked && <Check size={12} className="text-white" strokeWidth={3} />}
            </button>
            {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
        </label>
    );
}
