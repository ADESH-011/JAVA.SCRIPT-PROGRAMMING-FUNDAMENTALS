import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { summarizeNodeCounts } = require("../CH-07-(DOM-PART 1)/exercises.js");
const { buildDataAttributes } = require("../CH-08-(DOM-PART 2)/exercises.js");

test("summarizeNodeCounts aggregates tag names case-insensitively", () => {
    const out = summarizeNodeCounts([{ tagName: "DIV" }, { tagName: "P" }, { tagName: "div" }]);
    assert.deepEqual(out, { div: 2, p: 1 });
});

test("buildDataAttributes serializes key-value pairs cleanly", () => {
    assert.equal(buildDataAttributes({ id: 42, role: "admin" }), 'data-id="42" data-role="admin"');
});
