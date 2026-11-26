// Reusable Element Spec Builder & Class Manager

function createElementSpec(tag, attrs = {}, textContent = "") {
    return {
        tag: String(tag).toLowerCase(),
        attrs: { ...attrs },
        classes: new Set((attrs.class || "").split(/\s+/).filter(Boolean)),
        textContent: String(textContent)
    };
}

function toggleClassSpec(spec, className) {
    if (spec.classes.has(className)) {
        spec.classes.delete(className);
        return false;
    }
    spec.classes.add(className);
    return true;
}

function escapeHtml(raw) {
    return String(raw)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

if (typeof module !== "undefined") {
    module.exports = { createElementSpec, toggleClassSpec, escapeHtml };
}
