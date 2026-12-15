/**
 * ModalFrame.jsx
 * ----------------------------------------------------------------------------
 * The inside of a form-style popup: header (title, subtitle, X button) with a
 * divider, a body that SCROLLS INSIDE the popup (see ScrollArea), and an
 * optional footer that stays pinned at the bottom.
 * Use it inside <Modal layout="custom" showClose={false} showCircle={false}>.
 *
 * PROPS
 *   as          root element (default "div"). Use as="form" together with
 *               onSubmit to make the whole popup a form.
 *   title       heading text
 *   subtitle    optional smaller line under the title
 *   onClose     () => void   (X button; hidden when omitted)
 *   footer      optional node pinned under the body (put buttons here if you
 *               want them always visible; otherwise put them at the end of children)
 *   children    the body content
 *   bodyClassName  padding of the body (default "px-7 py-6")
 *   ...rest     any other prop goes to the root (onSubmit, noValidate...)
 *
 * EXAMPLE
 *   <Modal open={open} onClose={close} layout="custom" showClose={false}
 *          showCircle={false} maxWidth="27rem">
 *       <ModalFrame as="form" onSubmit={save} title="Edit" onClose={close}>
 *           ...fields...
 *       </ModalFrame>
 *   </Modal>
 *
 * TO CHANGE X, EDIT Y
 *   - Header spacing / title size -> the <header> classes below
 *   - Body spacing                -> the bodyClassName prop
 * ----------------------------------------------------------------------------
 */

import { X } from "lucide-react";
import ScrollArea from "./ScrollArea";

export default function ModalFrame({
    as: Root = "div",
    title,
    subtitle,
    onClose,
    footer,
    children,
    bodyClassName = "px-7 py-6",
    ...rest
}: any) {
    return (
        <Root className="flex min-h-0 flex-1 flex-col" {...rest}>
            {/* ===== Header ===== */}
            <header
                className="flex shrink-0 items-start justify-between gap-4 px-7 py-6"
                style={{ borderBottom: "1px solid #f3f4f6" }}
            >
                <div className="min-w-0">
                    <h2 className="text-xl font-bold" style={{ color: "#111827" }}>
                        {title}
                    </h2>
                    {subtitle && (
                        <p className="mt-1 text-sm" style={{ color: "#9ca3af" }}>
                            {subtitle}
                        </p>
                    )}
                </div>
                {onClose && (
                    <button
                        type="button"
                        aria-label="Close"
                        onClick={onClose}
                        className="clickable-grow flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full"
                        style={{ background: "#f3f4f6", color: "#374151" }}
                    >
                        <X className="size-4" aria-hidden="true" />
                    </button>
                )}
            </header>

            {/* ===== Body (scrolls inside the popup) ===== */}
            <ScrollArea className="flex-1" contentClassName={bodyClassName}>
                {children}
            </ScrollArea>

            {/* ===== Optional pinned footer ===== */}
            {footer && (
                <footer
                    className="shrink-0 px-7 py-5"
                    style={{ borderTop: "1px solid #f3f4f6" }}
                >
                    {footer}
                </footer>
            )}
        </Root>
    );
}