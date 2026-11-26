# Chapter 03 Cheat Sheet: Operators & Conditionals

## Equality & Truthiness
- Prefer strict equality (`===`, `!==`) over loose equality (`==`, `!=`) to prevent coercion bugs.
- Six core falsy values: `false`, `0`, `""`, `null`, `undefined`, `NaN`.
- Nullish coalescing (`??`) only triggers on `null` or `undefined`, preserving `0` and `""`.
