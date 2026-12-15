import { cn } from "@/utils/cn";

/**
 * Small red counter bubble (e.g. unread notifications).
 * Position it from the parent with className, e.g. "absolute -right-1 -top-1".
 */
export default function Badge({ children, className }) {
    return (
        <span
            className={cn(
                "flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white",
                className
            )}
        >
            {children}
        </span>
    );
}