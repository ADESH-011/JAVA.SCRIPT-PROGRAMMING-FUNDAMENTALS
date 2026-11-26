import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { createElementSpec, toggleClassSpec, escapeHtml } = require("../CH-08-(DOM-PART 2)/dom-builder.js");

test("createElementSpec normalizes tag and initial classes", () => {
    const spec = createElementSpec("DIV", { id: "card-1", class: "card active" }, "Hello");
    assert.equal(spec.tag, "div");
    assert.equal(spec.classes.has("card"), true);
    assert.equal(spec.textContent, "Hello");
});

test("toggleClassSpec toggles class membership accurately", () => {
    const spec = createElementSpec("button", { class: "btn" });
    assert.equal(toggleClassSpec(spec, "active"), true);
    assert.equal(toggleClassSpec(spec, "active"), false);
});

test("escapeHtml neutralizes HTML injection characters", () => {
    assert.equal(escapeHtml("<script>alert('xss')</script>"), "&lt;script&gt;alert(&#39;xss&#39;)&lt;/script&gt;");
});
