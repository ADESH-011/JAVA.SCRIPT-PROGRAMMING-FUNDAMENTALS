import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { delay, fetchUserProfile, fetchParallelSummary } = require("../CH-12-CALLBACKS-PROMISES&ASYNC/java.js");
const { withTimeout, retryAsync, runWithConcurrency } = require("../CH-12-CALLBACKS-PROMISES&ASYNC/async-utils.js");

test("fetchUserProfile resolves sequential async dependencies", async () => {
    const data = await fetchUserProfile("u1");
    assert.equal(data.userId, "u1");
    assert.deepEqual(data.courses, ["CS101", "MATH201"]);
});

test("fetchParallelSummary resolves all promises concurrently", async () => {
    const res = await fetchParallelSummary([1, 2, 3]);
    assert.equal(res.length, 3);
});

test("withTimeout rejects slow promises cleanly", async () => {
    await assert.rejects(() => withTimeout(delay(60, "late"), 10, "SlowCall"), /timed out/);
});

test("retryAsync succeeds after transient failures and runWithConcurrency preserves order", async () => {
    let attempts = 0;
    const val = await retryAsync(async () => {
        attempts++;
        if (attempts < 3) throw new Error("flaky");
        return "recovered";
    }, 3, 2);
    assert.equal(val, "recovered");
    assert.equal(attempts, 3);

    const pooled = await runWithConcurrency([() => delay(10, "a"), () => delay(5, "b"), () => delay(5, "c")], 2);
    assert.deepEqual(pooled, ["a", "b", "c"]);
});
