import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { findById, findByClass, collectTextContent } = require("../CH-07-(DOM-PART 1)/dom-helpers.js");

const mockTree = {
    tag: "div", id: "root", className: "container",
    children: [
        { tag: "h1", id: "main-heading", className: "title", text: "Hello ", children: [] },
        { tag: "p", id: "p1", className: "text lead", text: "DOM", children: [] },
        { tag: "p", id: "p2", className: "text", text: " Tree", children: [] }
    ]
};

test("findById locates nested element or returns null", () => {
    assert.equal(findById(mockTree, "main-heading").tag, "h1");
    assert.equal(findById(mockTree, "missing"), null);
});

test("findByClass matches multiple class occurrences", () => {
    assert.equal(findByClass(mockTree, "text").length, 2);
});

test("collectTextContent recursively gathers descendant text", () => {
    assert.equal(collectTextContent(mockTree), "Hello DOM Tree");
});
