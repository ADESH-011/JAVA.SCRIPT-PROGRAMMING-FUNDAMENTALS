import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { buildUrl, HttpClient } = require("../CH-13-FETCH-API/http-client.js");

test("buildUrl serializes query parameters and drops nullish entries", () => {
    const out = buildUrl("https://api.example.com/items", { page: 2, filter: undefined, tag: "js" });
    assert.equal(out, "https://api.example.com/items?page=2&tag=js");
});

test("HttpClient performs GET/POST and throws on non-2xx responses", async () => {
    const mockFetch = async (url, init) => ({
        ok: !url.includes("fail"),
        status: url.includes("fail") ? 404 : 200,
        json: async () => ({ url, method: init.method, body: init.body ? JSON.parse(init.body) : null })
    });

    const client = new HttpClient("https://api.example.com", mockFetch);
    const getRes = await client.get("/users", { params: { active: true } });
    assert.equal(getRes.method, "GET");
    assert.ok(getRes.url.includes("active=true"));

    const postRes = await client.post("/users", { name: "Tanmay" });
    assert.equal(postRes.method, "POST");
    assert.equal(postRes.body.name, "Tanmay");

    await assert.rejects(() => client.get("/fail"), /HTTP Error 404/);
});
