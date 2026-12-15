import { cn } from "@/utils/cn";

// Visual styles. Add a new look by adding a key here.
const variants = {
    primary: "bg-brand-500 text-white hover:bg-brand-600",
    brand: "bg-brand-600 text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700",
    soft: "bg-brand-50 text-brand-600 hover:bg-brand-100",
    white: "bg-white text-slate-900 shadow-sm hover:bg-slate-50",
    ghost: "text-slate-500 hover:bg-slate-50",
};

// Size presets. "icon" is a square button for icon-only actions.
const sizes = {
    md: "px-3 py-2 rounded-2xl gap-2",
    lg: "px-6 py-3 rounded-2xl gap-2 font-semibold",
    icon: "h-10 w-10 rounded-2xl justify-center",
};

/**
 * Generic button.
 * Props:
 *  - as         element/component to render (default "button"). Pass a router
 *               Link to get a button-looking link: <Button as={Link} to="/">
 *  - variant    "primary" | "brand" | "soft" | "white" | "ghost"
 *  - size       "md" | "lg" | "icon"
 *  - className  extra classes
 * Any other prop (onClick, to, aria-label...) is passed to the element.
 * "clickable" adds the subtle grow-on-hover animation (see style/theme.css).
 */
export default function Button({
    as: Component = "button",
    variant = "primary",
    size = "md",
    className,
    children,
    ...props
}: any) {
    return (
        <Component
            className={cn(
                "clickable-grow inline-flex items-center",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
}