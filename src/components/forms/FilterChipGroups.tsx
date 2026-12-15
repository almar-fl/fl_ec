/**
 * FilterChipGroups.jsx
 * ----------------------------------------------------------------------------
 * Several FilterChips groups in one wrapping row, separated by a thin divider
 * (the Careers page: Department | Type | Level).
 * Each group is independent: it has its own options, value, onChange and colors.
 *
 * PROPS
 *   groups   array of objects; every key is passed straight to <FilterChips>:
 *            { id, options, value, onChange, activeColor?, activeTextColor?, ... }
 *   className  extra classes on the wrapper
 *
 * The divider is hidden on phones (below sm), where chips just wrap.
 * To change the divider look -> edit DIVIDER_COLOR / the divider <span>.
 * ----------------------------------------------------------------------------
 */

import { Fragment } from "react";
import FilterChips from "./FilterChips";

const DIVIDER_COLOR = "#d1d5db";

export default function FilterChipGroups({ groups, className = "" }) {
    return (
        <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-2.5 ${className}`}>
            {groups.map(({ id, ...chipProps }, index) => (
                <Fragment key={id}>
                    {index > 0 && (
                        <span
                            aria-hidden="true"
                            className="mx-1 hidden h-6 w-px sm:block"
                            style={{ background: DIVIDER_COLOR }}
                        />
                    )}
                    {/* display: contents lets chips from all groups wrap together */}
                    <FilterChips {...chipProps} style={{ display: "contents" }} />
                </Fragment>
            ))}
        </div>
    );
}