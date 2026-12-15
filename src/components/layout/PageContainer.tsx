/**
 * PageContainer.jsx
 * ---------------------------------------------------------------
 * PURPOSE: Centers page content, limits its width, and scales it so
 * the design matches Figma (drawn at a 16px root font size).
 * It sets NO background: the gradient comes from MainLayout.
 *
 * SPACING between sections: "space-y-5 md:space-y-7"
 *  (25px / 35px at your 20px root, shown as 20px / 28px after the zoom)
 *
 * TO CHANGE X, EDIT Y
 *  - Visible content width   -> --content-max-width in style/theme.css
 *  - Overall size of content -> --content-scale in style/theme.css
 *  - Space between sections  -> "space-y-5 md:space-y-7" below
 * ---------------------------------------------------------------
 */
import { cn } from "@/utils/cn";

export default function PageContainer({ className, children }: any) {
    return (
        <div className="mx-auto w-full" style={{ maxWidth: "var(--content-max-width)" }}>
            <div
                className={cn("w-full space-y-5 md:space-y-7", className)}
                style={{ zoom: "var(--content-scale)" }}
            >
                {children}
            </div>
        </div>
    );
}