import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { uniqueElements, chunkArray, groupByKey } = require("../CH-05-ARRAY/exercises.js");

test("uniqueElements preserves first-seen order without duplicates", () => {
    assert.deepEqual(uniqueElements([1, 2, 2, 3, 1, 4]), [1, 2, 3, 4]);
});

test("chunkArray splits into equal windows cleanly", () => {
    assert.deepEqual(chunkArray([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
    assert.throws(() => chunkArray([1], 0), RangeError);
});

test("groupByKey groups objects by attribute", () => {
    const grouped = groupByKey([{ t: "a", v: 1 }, { t: "b", v: 2 }, { t: "a", v: 3 }], "t");
    assert.equal(grouped.a.length, 2);
    assert.equal(grouped.b.length, 1);
});
