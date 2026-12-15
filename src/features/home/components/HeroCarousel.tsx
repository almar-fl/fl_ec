/**
 * HeroCarousel.jsx
 * ---------------------------------------------------------------
 * PURPOSE: Banner at the top of Home. Cross-fades between slides,
 * dots, auto-play (pauses on hover). No arrows. Max MAX_SLIDES.
 *
 * DISPLAY SCALING (100% / 125% / 150% ...)
 *  - md and up : the height follows the width (fixed aspect ratio), so the
 *                whole photo stays visible at any Windows/browser scale.
 *  - Below md  : a minimum height is used, and the LEFT part of the photo shows.
 *  - Text and dots are sized from the carousel's own width (cqw units),
 *    not the screen width, so they scale together with the banner.
 *
 * SLIDE FIELDS: imageUrl (photo), gradient (fallback), and optional
 * eyebrow / title / description. With no text, only the photo shows.
 *
 * TO CHANGE X, EDIT Y
 *  - Banner shape      -> "md:aspect-[1210/312]" (set it to your image's width/height)
 *  - Phone height      -> "min-h-[15rem]"
 *  - Title size        -> fontSize clamp() on the <h2> (4.2cqw = 4.2% of the banner width)
 *  - Max slides        -> MAX_SLIDES
 *  - Text shade        -> SCRIM
 *  - Auto-play         -> useCarousel(..., { interval })
 * ---------------------------------------------------------------
 */
import { useCarousel } from "../hooks/useCarousel";

const MAX_SLIDES = 5;
const SCRIM = "linear-gradient(90deg, rgba(0,0,0,0.55), rgba(0,0,0,0.15) 60%, rgba(0,0,0,0))";

export default function HeroCarousel({ slides: allSlides = [] }) {
    const slides = allSlides.slice(0, MAX_SLIDES);
    const { index, goTo, pause, resume } = useCarousel(slides.length);

    if (slides.length === 0) return null;

    return (
        <section
            aria-label="Highlights"
            className="relative min-h-[15rem] overflow-hidden md:aspect-[1210/312] md:min-h-0"
            style={{
                borderRadius: "var(--card-radius)",
                boxShadow: "var(--card-shadow)",
                containerType: "inline-size", // lets children use cqw (carousel width) units
            }}
            onMouseEnter={pause}
            onMouseLeave={resume}
        >
            {slides.map((slide, i) => {
                const hasText = slide.eyebrow || slide.title || slide.description;
                const [from, to] = slide.gradient ?? ["#14532d", "#166534"];
                return (
                    <div
                        key={slide.id}
                        aria-hidden={i !== index}
                        className="absolute inset-0 flex items-center"
                        style={{
                            background: `linear-gradient(120deg, ${from}, ${to})`,
                            opacity: i === index ? 1 : 0,
                            transition: "opacity 600ms ease",
                            pointerEvents: i === index ? "auto" : "none",
                        }}
                    >
                        {slide.imageUrl && (
                            <img
                                src={slide.imageUrl}
                                alt={slide.title ?? ""}
                                loading={i === 0 ? "eager" : "lazy"}
                                className="absolute inset-0 h-full w-full object-cover object-left md:object-center"
                            />
                        )}

                        {hasText && (
                            <>
                                <div className="absolute inset-0" style={{ background: SCRIM }} />
                                <div
                                    className="relative text-white"
                                    style={{ maxWidth: "60cqw", padding: "clamp(1rem, 4cqw, 3rem)" }}
                                >
                                    {slide.eyebrow && (
                                        <p
                                            className="font-bold uppercase tracking-widest"
                                            style={{ fontSize: "clamp(0.7rem, 1.6cqw, 1.1rem)" }}
                                        >
                                            {slide.eyebrow}
                                        </p>
                                    )}
                                    {slide.title && (
                                        <h2
                                            className="font-bold leading-tight"
                                            style={{ fontSize: "clamp(1.4rem, 4.2cqw, 3.2rem)" }}
                                        >
                                            {slide.title}
                                        </h2>
                                    )}
                                    {slide.description && (
                                        <p
                                            className="mt-2 line-clamp-2 text-white/90"
                                            style={{ fontSize: "clamp(0.75rem, 1.5cqw, 1.05rem)" }}
                                        >
                                            {slide.description}
                                        </p>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                );
            })}

            <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2 md:bottom-4">
                {slides.map((slide, i) => (
                    <button
                        key={slide.id}
                        type="button"
                        aria-label={`Go to slide ${i + 1}`}
                        onClick={() => goTo(i)}
                        style={{
                            height: "0.4rem",
                            width: i === index ? "1.5rem" : "0.4rem",
                            borderRadius: "999px",
                            background: i === index ? "#fff" : "rgba(255,255,255,0.5)",
                            transition: "width 300ms ease",
                        }}
                    />
                ))}
            </div>
        </section>
    );
}