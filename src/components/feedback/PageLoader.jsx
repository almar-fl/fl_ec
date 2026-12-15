/**
 * Spinner shown while a lazy-loaded page is downloading.
 * Used as the <Suspense> fallback in MainLayout.
 */
export default function PageLoader() {
    return (
        <div className="flex h-64 items-center justify-center">
            <span className="h-8 w-8 animate-spin rounded-full border-4 border-brand-100 border-t-brand-500" />
        </div>
    );
}