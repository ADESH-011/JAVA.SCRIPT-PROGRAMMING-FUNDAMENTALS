import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { isPalindrome, countVowels, fizzBuzz } = require("../CH-04-LOOPS&STRING/exercises.js");

test("isPalindrome handles punctuation and mixed case", () => {
    assert.equal(isPalindrome("A man, a plan, a canal: Panama"), true);
    assert.equal(isPalindrome("javascript"), false);
});

test("countVowels counts lowercase and uppercase vowels", () => {
    assert.equal(countVowels("Hello World"), 3);
});

test("fizzBuzz produces accurate sequence up to 15", () => {
    const res = fizzBuzz(15);
    assert.equal(res[2], "Fizz");
    assert.equal(res[4], "Buzz");
    assert.equal(res[14], "FizzBuzz");
});
