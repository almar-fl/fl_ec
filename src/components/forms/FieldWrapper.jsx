/**
 * FieldWrapper.jsx
 * ----------------------------------------------------------------------------
 * The label, "(optional)" mark, hint and error message around any field.
 * InputField, Select and Autocomplete all use it, so labels look the same
 * everywhere.
 *
 * PROPS
 *   id        id of the field (the label points to it; hint/error ids derive from it)
 *   label     text above the field (omit for no label)
 *   optional  shows a gray "(optional)" after the label
 *   required  shows a red * after the label
 *   hint      small gray text under the field (hidden while there is an error)
 *   error     small red text under the field
 *   className extra classes on the wrapper
 *
 * TO CHANGE X, EDIT Y
 *   - Label look   -> the <label> below
 *   - Error color  -> ERROR_COLOR below
 * ----------------------------------------------------------------------------
 */

const ERROR_COLOR = "#dc2626";

export default function FieldWrapper({
    id,
    label,
    optional = false,
    required = false,
    hint,
    error,
    className = "",
    children,
}) {
    return (
        <div className={`flex flex-col ${className}`}>
            {label && (
                <label
                    htmlFor={id}
                    className="mb-2 text-sm font-bold"
                    style={{ color: "#111827" }}
                >
                    {label}
                    {required && (
                        <span style={{ color: ERROR_COLOR }} aria-hidden="true">
                            {" "}*
                        </span>
                    )}
                    {optional && (
                        <span className="font-normal" style={{ color: "#9ca3af" }}>
                            {" "}(optional)
                        </span>
                    )}
                </label>
            )}

            {children}

            {error ? (
                <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs" style={{ color: ERROR_COLOR }}>
                    {error}
                </p>
            ) : hint ? (
                <p id={`${id}-hint`} className="mt-1.5 text-xs" style={{ color: "#9ca3af" }}>
                    {hint}
                </p>
            ) : null}
        </div>
    );
}