import logoImage from "@/assets/images/logo.png";
import { APP_CONFIG } from "@/config/app.config";
import { cn } from "@/utils/cn";

/**
 * Company logo image (replaces the old text version).
 * The file lives in src/assets/images/. To use a different file, change the
 * import above (e.g. logo.svg).
 *
 * Props:
 *  - className  extra classes, e.g. to limit the width: "max-w-40"
 */
export default function Logo({ className }) {
    return (
        <img
            src={logoImage}
            alt={APP_CONFIG.name}
            // w-full fills the available width; h-auto keeps the original proportions
            className={cn("h-auto w-full select-none object-contain", className)}
            draggable={false}
        />
    );
}