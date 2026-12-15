/**
 * Page footer: centered text only, no background.
 * Shown at the bottom of every page (rendered by MainLayout).
 *
 * To change the wording, edit the constants below.
 * To change the color, edit text-brand-300 (palette in style/theme.css).
 */
const APP_NAME = "EmployeeConnect";
const SUBTITLE = "Internal Portal";
const CREDIT = "the IT Team";

export default function Footer() {
    return (
        <footer className="px-4 pb-6 pt-2 text-center text-sm sm:px-8 text-brand-300">
            <span aria-hidden="true">✦ </span>
            {APP_NAME} · {SUBTITLE} · Made with{" "}
            <span aria-label="love">♥</span> by {CREDIT}
        </footer>
    );
}