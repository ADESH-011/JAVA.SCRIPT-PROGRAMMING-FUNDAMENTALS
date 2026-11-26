import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { ShoppingCart } = require("../CH-11-CLASSES-OBJECTS/exercises.js");
const { settleSafely } = require("../CH-12-CALLBACKS-PROMISES&ASYNC/exercises.js");

test("ShoppingCart applies injectable discount strategy", () => {
    const cart = new ShoppingCart((sub) => sub * 0.9);
    cart.addItem("Book", 50, 2);
    assert.equal(cart.subtotal(), 100);
    assert.equal(cart.finalTotal(), 90);
});

test("settleSafely separates fulfilled values and rejection messages", async () => {
    const res = await settleSafely([
        async () => "ok",
        async () => { throw new Error("boom"); }
    ]);
    assert.deepEqual(res.succeeded, ["ok"]);
    assert.deepEqual(res.failed, ["boom"]);
});
