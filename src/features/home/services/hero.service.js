/**
 * hero.service.js (Home)
 * ---------------------------------------------------------------
 * PURPOSE: Gives Home its hero slides with real image URLs.
 * Reads src/data/home.data.json -> "hero"; images live in
 * src/assets/features/home/ (JSON stores only the file name).
 *
 * API STEP: the carousel will be dynamic later. Replace the first
 * line of fetchHeroSlides with your fetch; set `imageUrl` from the
 * API field. Nothing else changes.
 * ---------------------------------------------------------------
 */
import homeData from "@/data/home.data.json";
import { createAssetResolver } from "@/utils/assets";

const resolveImage = createAssetResolver(
    import.meta.glob("/src/assets/features/home/*.{jpg,jpeg,png,webp,avif}", {
        eager: true,
        import: "default",
    })
);

export async function fetchHeroSlides() {
    return (homeData.hero ?? []).map((slide) => ({
        ...slide,
        imageUrl: resolveImage(slide.image),
    }));
}