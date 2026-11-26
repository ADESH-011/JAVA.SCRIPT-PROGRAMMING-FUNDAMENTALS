import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { calculateGrade, checkPermissionMask, applyDiscount } = require("../CH-03-OPREATORS&ConditionalStatement/exercises.js");

test("calculateGrade maps scores accurately and validates bounds", () => {
    assert.equal(calculateGrade(95), "A+");
    assert.equal(calculateGrade(73), "B");
    assert.equal(calculateGrade(42), "F");
    assert.throws(() => calculateGrade(105), RangeError);
});

test("checkPermissionMask verifies bitwise flags", () => {
    const READ = 1, WRITE = 2, EXEC = 4;
    const perms = READ | WRITE;
    assert.equal(checkPermissionMask(perms, READ), true);
    assert.equal(checkPermissionMask(perms, EXEC), false);
});

test("applyDiscount computes discounted totals", () => {
    assert.equal(applyDiscount(100, "gold"), 80);
    assert.equal(applyDiscount(100, "unknown"), 100);
});
