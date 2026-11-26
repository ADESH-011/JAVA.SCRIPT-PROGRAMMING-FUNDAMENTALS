// Chapter 07 Exercises: Node Inspection & Selector Mapping

function summarizeNodeCounts(elements) {
    return elements.reduce((counts, el) => {
        const tag = (el.tagName || el.tag || "unknown").toLowerCase();
        counts[tag] = (counts[tag] || 0) + 1;
        return counts;
    }, {});
}

if (typeof module !== "undefined") {
    module.exports = { summarizeNodeCounts };
}
