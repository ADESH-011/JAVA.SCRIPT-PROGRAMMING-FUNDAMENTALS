// Chapter 08 Exercises: Dynamic Attribute & Badge Formatting

function buildDataAttributes(dataObj) {
    return Object.entries(dataObj)
        .map(([k, v]) => `data-${k}="${String(v).replace(/"/g, "&quot;")}"`)
        .join(" ");
}

if (typeof module !== "undefined") {
    module.exports = { buildDataAttributes };
}
