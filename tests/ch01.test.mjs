import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { inspectType, safeAdd, formatGreeting } = require("../CH-01-INTRO-JS/exercises.js");

test("inspectType distinguishes null, array, and primitives", () => {
    assert.equal(inspectType(null), "null");
    assert.equal(inspectType([1, 2]), "array");
    assert.equal(inspectType(42), "number");
    assert.equal(inspectType("js"), "string");
});

test("safeAdd converts numeric strings safely and rejects invalid input", () => {
    assert.equal(safeAdd("12", 8), 20);
    assert.throws(() => safeAdd("abc", 1), TypeError);
});

test("formatGreeting pads chapter number", () => {
    assert.equal(formatGreeting("Tanmay", 1), "Welcome Tanmay to Chapter 01!");
});
