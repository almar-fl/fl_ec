/*
 * useLeadersTree.js
 * ------------------------------------------------------------------
 * Turns the flat LEADERS list into a tree using each leader's
 * `reportsTo` (the id of their manager, or null for the top person).
 *
 * Returns an array of root nodes. Every node is:
 *   { leader, children: [node, ...], order }
 * `order` is the position when reading the chart level by level
 * (top first, then left to right); the cards use it for the domino
 * pop-in delay.
 *
 * To change who reports to whom -> edit `reportsTo` in leaders.data.js.
 * A leader whose manager id is missing becomes a root of its own.
 * ------------------------------------------------------------------
 */

import { useMemo } from "react";

export function buildLeadersTree(leaders) {
    const nodes = new Map<any, any>(
        leaders.map((leader) => [leader.id, { leader, children: [], order: 0 }]),
    );

    const roots = [];
    leaders.forEach((leader) => {
        const node = nodes.get(leader.id);
        const parent = leader.reportsTo ? nodes.get(leader.reportsTo) : null;
        if (parent) parent.children.push(node);
        else roots.push(node);
    });

    /* Number the nodes level by level (breadth-first) */
    let order = 0;
    const queue = [...roots];
    while (queue.length > 0) {
        const node = queue.shift();
        node.order = order++;
        queue.push(...node.children);
    }

    /* Dev hint: a normal chart has exactly one top person */
    if (import.meta.env.DEV && roots.length > 1) {
        console.warn(
            `[OrgChart] ${roots.length} leaders have no valid reportsTo and are drawn as top-level. Check reportsTo in leaders.data.js.`,
        );
    }

    return roots;
}

export function useLeadersTree(leaders) {
    return useMemo(() => buildLeadersTree(leaders), [leaders]);
}