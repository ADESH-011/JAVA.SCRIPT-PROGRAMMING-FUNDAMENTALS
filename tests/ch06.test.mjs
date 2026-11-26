import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { memoize, curryAdd, pipe } = require("../CH-06-FUNCTIONS/exercises.js");

test("memoize caches duplicate calls", () => {
    let calls = 0;
    const square = memoize((n) => { calls++; return n * n; });
    assert.equal(square(5), 25);
    assert.equal(square(5), 25);
    assert.equal(calls, 1);
});

test("curryAdd sums three curried invocations", () => {
    assert.equal(curryAdd(2)(3)(4), 9);
});

test("pipe composes functions left to right", () => {
    const fn = pipe((x) => x + 1, (x) => x * 10);
    assert.equal(fn(2), 30);
});
