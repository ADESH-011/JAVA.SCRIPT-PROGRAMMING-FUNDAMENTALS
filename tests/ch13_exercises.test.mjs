import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { CachedFetcher } = require("../CH-13-FETCH-API/exercises.js");

test("CachedFetcher caches responses within TTL window", async () => {
    let networkCalls = 0;
    const mockClient = { get: async (p) => { networkCalls++; return { path: p }; } };
    const fetcher = new CachedFetcher(mockClient, 500);
    const first = await fetcher.fetchJson("/info");
    const second = await fetcher.fetchJson("/info");
    assert.equal(first.fromCache, false);
    assert.equal(second.fromCache, true);
    assert.equal(networkCalls, 1);
});
