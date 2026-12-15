/**
 * useImageFallback.js
 * ---------------------------------------------------------------
 * PURPOSE: Tells a component whether to show an image or its fallback.
 * Falls back when `src` is empty OR the image fails to load. It resets
 * on its own when `src` changes.
 *
 * USAGE
 *   const { showImage, onError } = useImageFallback(src);
 *   {showImage ? <img src={src} onError={onError} /> : <Fallback />}
 * ---------------------------------------------------------------
 */
import { useCallback, useState } from "react";

export function useImageFallback(src) {
    const [failedSrc, setFailedSrc] = useState(null);
    const showImage = Boolean(src) && failedSrc !== src;
    const onError = useCallback(() => setFailedSrc(src), [src]);
    return { showImage, onError };
}