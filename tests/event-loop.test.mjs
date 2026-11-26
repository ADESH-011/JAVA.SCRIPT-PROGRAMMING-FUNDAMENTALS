import test from "node:test";
import assert from "node:assert/strict";

test("microtasks always execute before setTimeout macrotasks", async () => {
    const order = [];
    order.push("sync-1");
    setTimeout(() => order.push("macrotask"), 0);
    Promise.resolve().then(() => order.push("microtask"));
    order.push("sync-2");
    await new Promise((r) => setTimeout(r, 20));
    assert.deepEqual(order, ["sync-1", "sync-2", "microtask", "macrotask"]);
});
