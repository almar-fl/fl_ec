/**
 * Joins class names, skipping falsy values.
 * Lets us write conditional classes cleanly:
 *   cn("base", isActive && "bg-brand-50", className)
 */
export function cn(...classes) {
    return classes.filter(Boolean).join(" ");
}