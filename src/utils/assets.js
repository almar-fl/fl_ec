/**
 * assets.js
 * ---------------------------------------------------------------
 * PURPOSE: JSON files can't import images, so they store a FILE NAME
 * ("memorial-park.jpg"). This turns that name into a real URL.
 *
 * The lookup works with or without the extension:
 *   resolve("memorial-park.jpg") and resolve("memorial-park") both work.
 *
 * USAGE (in a service; import.meta.glob must be written literally there):
 *   const resolve = createAssetResolver(
 *     import.meta.glob("/src/assets/features/x/*.{jpg,png}", { eager: true, import: "default" })
 *   );
 *
 * A full URL ("https://...") is returned as it is. Not found -> null.
 * ---------------------------------------------------------------
 */
export function createAssetResolver(modules) {
    const byName = new Map();
    Object.entries(modules).forEach(([path, url]) => {
        const fileName = path.split("/").pop();
        byName.set(fileName, url);
        byName.set(fileName.replace(/\.[^.]+$/, ""), url); // without extension
    });

    return (value) => {
        if (!value) return null;
        if (/^(https?:)?\/\//.test(value)) return value;
        return byName.get(value) ?? null;
    };
}