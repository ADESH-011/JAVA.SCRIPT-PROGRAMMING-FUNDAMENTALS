// Isomorphic DOM Tree Query Simulator Helpers

function findById(node, id) {
    if (!node) return null;
    if (node.id === id) return node;
    for (const child of node.children || []) {
        const match = findById(child, id);
        if (match) return match;
    }
    return null;
}

function findByClass(node, className, results = []) {
    if (!node) return results;
    const classes = (node.className || "").split(/\s+/).filter(Boolean);
    if (classes.includes(className)) results.push(node);
    for (const child of node.children || []) {
        findByClass(child, className, results);
    }
    return results;
}

function collectTextContent(node) {
    if (!node) return "";
    let out = node.text || "";
    for (const child of node.children || []) {
        out += collectTextContent(child);
    }
    return out;
}

if (typeof module !== "undefined") {
    module.exports = { findById, findByClass, collectTextContent };
}
