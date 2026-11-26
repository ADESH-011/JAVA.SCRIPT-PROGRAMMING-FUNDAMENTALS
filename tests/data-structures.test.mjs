import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { Stack, LRUCache } = require("../CH-11-CLASSES-OBJECTS/data-structures.js");

test("Stack follows LIFO ordering", () => {
    const s = new Stack();
    s.push("a");
    s.push("b");
    assert.equal(s.peek(), "b");
    assert.equal(s.pop(), "b");
    assert.equal(s.size(), 1);
});

test("LRUCache evicts least-recently-used key when capacity exceeded", () => {
    const cache = new LRUCache(2);
    cache.put("x", 1);
    cache.put("y", 2);
    cache.get("x"); // refreshes x
    cache.put("z", 3); // evicts y
    assert.equal(cache.get("y"), undefined);
    assert.equal(cache.get("x"), 1);
});
