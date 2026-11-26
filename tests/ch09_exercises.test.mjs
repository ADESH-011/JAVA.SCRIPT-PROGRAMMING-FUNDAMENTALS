import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { validateRegistrationForm } = require("../CH-09-EVENTS-IN-JS/exercises.js");

test("validateRegistrationForm enforces email format and password length", () => {
    assert.equal(validateRegistrationForm({ email: "dev@example.com", password: "secretpassword" }).valid, true);
    const bad = validateRegistrationForm({ email: "invalid", password: "123" });
    assert.equal(bad.valid, false);
    assert.equal(bad.errors.length, 2);
});
