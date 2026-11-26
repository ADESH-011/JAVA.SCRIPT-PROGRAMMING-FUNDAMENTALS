// Chapter 01 Practice Exercises: Environment & Type Coercion

function inspectType(value) {
    if (value === null) return "null";
    if (Array.isArray(value)) return "array";
    return typeof value;
}

function safeAdd(a, b) {
    const numA = Number(a);
    const numB = Number(b);
    if (Number.isNaN(numA) || Number.isNaN(numB)) {
        throw new TypeError("Both arguments must be numeric or numeric strings");
    }
    return numA + numB;
}

function formatGreeting(name, chapter = 1) {
    return `Welcome ${name} to Chapter ${String(chapter).padStart(2, "0")}!`;
}

if (typeof module !== "undefined") {
    module.exports = { inspectType, safeAdd, formatGreeting };
}
