/**
 * SearchInput.jsx
 * ----------------------------------------------------------------------------
 * Reusable white, rounded search box with a leading magnifier icon.
 * Import with: import SearchInput from "@/components/forms/SearchInput";
 *
 * Props: value, onChange(newValue: string), placeholder, className
 * ----------------------------------------------------------------------------
 */

import { Search } from "lucide-react";

export default function SearchInput({
    value,
    onChange,
    placeholder = "Search...",
    className = "",
}) {
    return (
        <label
            className={`flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-sm ${className}`}
        >
            <Search size={16} className="shrink-0" style={{ color: "#9ca3af" }} />
            <input
                type="search"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                aria-label={placeholder}
                className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                style={{ color: "#374151" }}
            />
        </label>
    );
}