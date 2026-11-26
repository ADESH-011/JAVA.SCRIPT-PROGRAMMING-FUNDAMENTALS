import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { createProfile, swapValues, demonstrateShadowing } = require("../CH-02-VARIABLE&DATATYPES/exercises.js");

test("createProfile freezes properties and computes isAdult", () => {
    const p = createProfile("Aarav", 21, ["JS", "HTML"]);
    assert.equal(p.isAdult, true);
    assert.equal(Object.isFrozen(p), true);
    assert.equal(Object.isFrozen(p.skills), true);
});

test("swapValues exchanges two values using destructuring", () => {
    assert.deepEqual(swapValues(10, 20), [20, 10]);
});

test("demonstrateShadowing preserves outer let binding", () => {
    assert.equal(demonstrateShadowing("outer"), "outer");
});
