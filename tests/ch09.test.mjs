import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { EventBus, debounce } = require("../CH-09-EVENTS-IN-JS/event-utils.js");

test("EventBus subscribes, emits payloads, and unsubscribes cleanly", () => {
    const bus = new EventBus();
    const seen = [];
    const unsub = bus.on("ping", (val) => seen.push(val));
    assert.equal(bus.emit("ping", "first"), 1);
    unsub();
    assert.equal(bus.emit("ping", "second"), 0);
    assert.deepEqual(seen, ["first"]);
});

test("debounce collapses rapid bursts into a single trailing call", async () => {
    let count = 0;
    const debounced = debounce(() => { count++; }, 20);
    debounced();
    debounced();
    debounced();
    await new Promise((r) => setTimeout(r, 50));
    assert.equal(count, 1);
});
