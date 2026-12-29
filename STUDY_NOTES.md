# JavaScript Study & DOM/Async Notes

Incremental practice notes covering `CH-01-INTRO-JS` through `CH-13-FETCH-API`.

## Encapsulating state with closures

- **Date:** 2026-09-11
- **Topic:** `closures-state`
- **Note:** Return narrow getter/action interfaces from factory functions without exposing internal mutable variables.

## CH-09-EVENTS-IN-JS modern JS idioms

- **Date:** 2026-09-25
- **Topic:** `ch-09-events-in-js-patterns`
- **Note:** Noted modern idioms and cleanup opportunities relevant to `CH-09-EVENTS-IN-JS` (event delegation and keyboard guards).

## CH-02-VARIABLE&DATATYPES review: typeof edge cases and primitives

- **Date:** 2026-09-25
- **Topic:** `ch-02-variable&datatypes-notes`
- **Note:** Reviewed `CH-02-VARIABLE&DATATYPES` focusing on typeof edge cases and primitives and clean ES6+ conventions.

## Deep cloning with structuredClone

- **Date:** 2026-09-25
- **Topic:** `structured-clone`
- **Note:** Use `structuredClone(obj)` for plain nested data instead of `JSON.parse(JSON.stringify(obj))`.

## Event delegation on dynamic lists

- **Date:** 2026-09-25
- **Topic:** `event-delegation`
- **Note:** Attach one listener to a parent container and match via `e.target.closest(selector)` instead of per-item listeners.

## CH-05-ARRAY review: map/filter/reduce chaining

- **Date:** 2026-09-27
- **Topic:** `ch-05-array-notes`
- **Note:** Reviewed `CH-05-ARRAY` focusing on map/filter/reduce chaining and clean ES6+ conventions.

## Explicit ES module boundaries

- **Date:** 2026-09-27
- **Topic:** `esm-modules`
- **Note:** Export pure helpers separately from DOM-binding code so logic stays easy to unit test in Node.

## Strict equality and coercion

- **Date:** 2026-09-27
- **Topic:** `strict-eq`
- **Note:** Always compare with `===`/`!==` to avoid implicit type coercion surprises (`0 == ''`, `null == undefined`).

## CH-11-CLASSES-OBJECTS DevTools debugging notes

- **Date:** 2026-09-28
- **Topic:** `ch-11-classes-objects-debugging`
- **Note:** Logged quick breakpoint, network, and console checks for diagnosing issues in `CH-11-CLASSES-OBJECTS`.

## Microtasks vs macrotasks ordering

- **Date:** 2026-09-28
- **Topic:** `event-loop`
- **Note:** Promise `.then`/`await` callbacks drain in the microtask queue before `setTimeout(..., 0)` macrotasks run.

## Quick syntax checks with node --check

- **Date:** 2026-09-28
- **Topic:** `node-check`
- **Note:** Validate standalone `.js` scripts via `node --check` and write deterministic assertions for pure functions.

## CH-04-LOOPS&STRING DevTools debugging notes

- **Date:** 2026-09-28
- **Topic:** `ch-04-loops&string-debugging`
- **Note:** Logged quick breakpoint, network, and console checks for diagnosing issues in `CH-04-LOOPS&STRING`.

## CH-04-LOOPS&STRING modern JS idioms

- **Date:** 2026-09-28
- **Topic:** `ch-04-loops&string-patterns`
- **Note:** Noted modern idioms and cleanup opportunities relevant to `CH-04-LOOPS&STRING` (template literals and string scanning).

## Nullish coalescing vs logical OR

- **Date:** 2026-09-30
- **Topic:** `nullish-coal`
- **Note:** Use `??` when `0`, `false`, or `''` are legitimate values; reserve `||` for general falsy fallbacks.

## CH-12-CALLBACKS-PROMISES&ASYNC modern JS idioms

- **Date:** 2026-10-06
- **Topic:** `ch-12-callbacks-promises&async-patterns`
- **Note:** Noted modern idioms and cleanup opportunities relevant to `CH-12-CALLBACKS-PROMISES&ASYNC` (async/await try/catch and parallel flows).

## CH-08-(DOM-PART 2) review: creating nodes cleanly without reflow churn

- **Date:** 2026-10-06
- **Topic:** `ch-08-(dom-part 2)-notes`
- **Note:** Reviewed `CH-08-(DOM-PART 2)` focusing on creating nodes cleanly without reflow churn and clean ES6+ conventions.

## Avoiding XSS with textContent

- **Date:** 2026-10-06
- **Topic:** `textcontent-xss`
- **Note:** Insert untrusted user strings with `textContent` or `replaceChildren` rather than interpolating into `innerHTML`.

## CH-08-(DOM-PART 2) modern JS idioms

- **Date:** 2026-10-06
- **Topic:** `ch-08-(dom-part 2)-patterns`
- **Note:** Noted modern idioms and cleanup opportunities relevant to `CH-08-(DOM-PART 2)` (creating nodes cleanly without reflow churn).

## Non-mutating array transforms

- **Date:** 2026-10-12
- **Topic:** `immutable-sort`
- **Note:** Use `toSorted`/`slice().sort()` and `map`/`filter` so original UI state arrays aren't mutated in place.

## CH-02-VARIABLE&DATATYPES edge-case checklist

- **Date:** 2026-10-16
- **Topic:** `ch-02-variable&datatypes-checks`
- **Note:** Recorded edge cases for `CH-02-VARIABLE&DATATYPES`: null elements, empty inputs, and rejected promises.

## Guarding localStorage JSON parsing

- **Date:** 2026-10-17
- **Topic:** `json-storage`
- **Note:** Wrap `JSON.parse(localStorage.getItem(k))` in `try/catch` and handle quota or private-mode exceptions.

## CH-06-FUNCTIONS edge-case checklist

- **Date:** 2026-10-17
- **Topic:** `ch-06-functions-checks`
- **Note:** Recorded edge cases for `CH-06-FUNCTIONS`: null elements, empty inputs, and rejected promises.

## CH-13-FETCH-API review: AbortController, res.ok, and error states

- **Date:** 2026-10-17
- **Topic:** `ch-13-fetch-api-notes`
- **Note:** Reviewed `CH-13-FETCH-API` focusing on AbortController, res.ok, and error states and clean ES6+ conventions.

## CH-13-FETCH-API modern JS idioms

- **Date:** 2026-10-24
- **Topic:** `ch-13-fetch-api-patterns`
- **Note:** Noted modern idioms and cleanup opportunities relevant to `CH-13-FETCH-API` (AbortController, res.ok, and error states).

## CH-08-(DOM-PART 2) DevTools debugging notes

- **Date:** 2026-10-24
- **Topic:** `ch-08-(dom-part 2)-debugging`
- **Note:** Logged quick breakpoint, network, and console checks for diagnosing issues in `CH-08-(DOM-PART 2)`.

## CH-12-CALLBACKS-PROMISES&ASYNC edge-case checklist

- **Date:** 2026-10-24
- **Topic:** `ch-12-callbacks-promises&async-checks`
- **Note:** Recorded edge cases for `CH-12-CALLBACKS-PROMISES&ASYNC`: null elements, empty inputs, and rejected promises.

## CH-08-(DOM-PART 2) edge-case checklist

- **Date:** 2026-10-31
- **Topic:** `ch-08-(dom-part 2)-checks`
- **Note:** Recorded edge cases for `CH-08-(DOM-PART 2)`: null elements, empty inputs, and rejected promises.

## Batching DOM inserts with DocumentFragment

- **Date:** 2026-11-01
- **Topic:** `fragment-batch`
- **Note:** Append generated rows into a `DocumentFragment` before attaching once to minimize layout reflows.

## CH-09-EVENTS-IN-JS review: event delegation and keyboard guards

- **Date:** 2026-11-01
- **Topic:** `ch-09-events-in-js-notes`
- **Note:** Reviewed `CH-09-EVENTS-IN-JS` focusing on event delegation and keyboard guards and clean ES6+ conventions.

## CH-04-LOOPS&STRING edge-case checklist

- **Date:** 2026-11-01
- **Topic:** `ch-04-loops&string-checks`
- **Note:** Recorded edge cases for `CH-04-LOOPS&STRING`: null elements, empty inputs, and rejected promises.

## CH-10-PROJECT-1 modern JS idioms

- **Date:** 2026-11-05
- **Topic:** `ch-10-project-1-patterns`
- **Note:** Noted modern idioms and cleanup opportunities relevant to `CH-10-PROJECT-1` (state resets and edge-case UI clicks).

## Using reduce without obscure nesting

- **Date:** 2026-11-13
- **Topic:** `reduce-clarity`
- **Note:** Provide an explicit initial accumulator to `reduce`, and prefer `for..of` when building multi-field objects.

## CH-09-EVENTS-IN-JS edge-case checklist

- **Date:** 2026-11-20
- **Topic:** `ch-09-events-in-js-checks`
- **Note:** Recorded edge cases for `CH-09-EVENTS-IN-JS`: null elements, empty inputs, and rejected promises.

## CH-02-VARIABLE&DATATYPES DevTools debugging notes

- **Date:** 2026-11-22
- **Topic:** `ch-02-variable&datatypes-debugging`
- **Note:** Logged quick breakpoint, network, and console checks for diagnosing issues in `CH-02-VARIABLE&DATATYPES`.

## Object destructuring with defaults

- **Date:** 2026-11-24
- **Topic:** `destructure`
- **Note:** Extract named fields with defaults (`const { limit = 10, page = 1 } = opts`) for readable option APIs.

## CH-01-INTRO-JS modern JS idioms

- **Date:** 2026-11-24
- **Topic:** `ch-01-intro-js-patterns`
- **Note:** Noted modern idioms and cleanup opportunities relevant to `CH-01-INTRO-JS` (script loading order and console checks).

## CH-05-ARRAY DevTools debugging notes

- **Date:** 2026-11-24
- **Topic:** `ch-05-array-debugging`
- **Note:** Logged quick breakpoint, network, and console checks for diagnosing issues in `CH-05-ARRAY`.

## Concise searches with find, some, every

- **Date:** 2026-11-24
- **Topic:** `flatmap-find`
- **Note:** Use `find` instead of `filter(...)[0]` and `some`/`every` for early-exit boolean checks.

## CH-07-(DOM-PART 1) review: querySelector caching and attributes

- **Date:** 2026-11-28
- **Topic:** `ch-07-(dom-part 1)-notes`
- **Note:** Reviewed `CH-07-(DOM-PART 1)` focusing on querySelector caching and attributes and clean ES6+ conventions.

## CH-04-LOOPS&STRING review: template literals and string scanning

- **Date:** 2026-11-30
- **Topic:** `ch-04-loops&string-notes`
- **Note:** Reviewed `CH-04-LOOPS&STRING` focusing on template literals and string scanning and clean ES6+ conventions.

## CH-11-CLASSES-OBJECTS edge-case checklist

- **Date:** 2026-11-30
- **Topic:** `ch-11-classes-objects-checks`
- **Note:** Recorded edge cases for `CH-11-CLASSES-OBJECTS`: null elements, empty inputs, and rejected promises.

## CH-03-OPREATORS&ConditionalStatement DevTools debugging notes

- **Date:** 2026-11-30
- **Topic:** `ch-03-opreators&conditionalstatement-debugging`
- **Note:** Logged quick breakpoint, network, and console checks for diagnosing issues in `CH-03-OPREATORS&ConditionalStatement`.

## CH-01-INTRO-JS review: script loading order and console checks

- **Date:** 2026-12-01
- **Topic:** `ch-01-intro-js-notes`
- **Note:** Reviewed `CH-01-INTRO-JS` focusing on script loading order and console checks and clean ES6+ conventions.

## CH-07-(DOM-PART 1) edge-case checklist

- **Date:** 2026-12-04
- **Topic:** `ch-07-(dom-part 1)-checks`
- **Note:** Recorded edge cases for `CH-07-(DOM-PART 1)`: null elements, empty inputs, and rejected promises.

## CH-13-FETCH-API DevTools debugging notes

- **Date:** 2026-12-07
- **Topic:** `ch-13-fetch-api-debugging`
- **Note:** Logged quick breakpoint, network, and console checks for diagnosing issues in `CH-13-FETCH-API`.

## Encapsulating class invariants with #fields

- **Date:** 2026-12-08
- **Topic:** `private-fields`
- **Note:** Use native `#private` class fields and methods for true runtime encapsulation in ES2022+.

## CH-03-OPREATORS&ConditionalStatement modern JS idioms

- **Date:** 2026-12-09
- **Topic:** `ch-03-opreators&conditionalstatement-patterns`
- **Note:** Noted modern idioms and cleanup opportunities relevant to `CH-03-OPREATORS&ConditionalStatement` (branch clarity and coercion checks).

## CH-01-INTRO-JS edge-case checklist

- **Date:** 2026-12-10
- **Topic:** `ch-01-intro-js-checks`
- **Note:** Recorded edge cases for `CH-01-INTRO-JS`: null elements, empty inputs, and rejected promises.

## CH-06-FUNCTIONS review: callbacks and default parameters

- **Date:** 2026-12-10
- **Topic:** `ch-06-functions-notes`
- **Note:** Reviewed `CH-06-FUNCTIONS` focusing on callbacks and default parameters and clean ES6+ conventions.

## CH-12-CALLBACKS-PROMISES&ASYNC DevTools debugging notes

- **Date:** 2026-12-10
- **Topic:** `ch-12-callbacks-promises&async-debugging`
- **Note:** Logged quick breakpoint, network, and console checks for diagnosing issues in `CH-12-CALLBACKS-PROMISES&ASYNC`.

## CH-05-ARRAY modern JS idioms

- **Date:** 2026-12-10
- **Topic:** `ch-05-array-patterns`
- **Note:** Noted modern idioms and cleanup opportunities relevant to `CH-05-ARRAY` (map/filter/reduce chaining).

## Syncing ARIA attributes with UI state

- **Date:** 2026-12-12
- **Topic:** `aria-sync`
- **Note:** Keep `aria-expanded`, `aria-selected`, and `aria-hidden` updated alongside CSS visibility classes.

## CH-09-EVENTS-IN-JS DevTools debugging notes

- **Date:** 2026-12-12
- **Topic:** `ch-09-events-in-js-debugging`
- **Note:** Logged quick breakpoint, network, and console checks for diagnosing issues in `CH-09-EVENTS-IN-JS`.

## Fault-tolerant parallel fetches

- **Date:** 2026-12-12
- **Topic:** `promise-allsettled`
- **Note:** Use `Promise.allSettled` when independent requests can partially fail without discarding healthy results.

## CH-03-OPREATORS&ConditionalStatement review: branch clarity and coercion checks

- **Date:** 2026-12-13
- **Topic:** `ch-03-opreators&conditionalstatement-notes`
- **Note:** Reviewed `CH-03-OPREATORS&ConditionalStatement` focusing on branch clarity and coercion checks and clean ES6+ conventions.

## CH-11-CLASSES-OBJECTS modern JS idioms

- **Date:** 2026-12-14
- **Topic:** `ch-11-classes-objects-patterns`
- **Note:** Noted modern idioms and cleanup opportunities relevant to `CH-11-CLASSES-OBJECTS` (method binding and clean constructors).

## Passive scroll and touch listeners

- **Date:** 2026-12-14
- **Topic:** `passive-scroll`
- **Note:** Mark non-preventing `scroll`/`touchstart` listeners `{ passive: true }` so scrolling never stalls on JS.

## CH-06-FUNCTIONS modern JS idioms

- **Date:** 2026-12-14
- **Topic:** `ch-06-functions-patterns`
- **Note:** Noted modern idioms and cleanup opportunities relevant to `CH-06-FUNCTIONS` (callbacks and default parameters).

## Lexical this in arrow functions

- **Date:** 2026-12-14
- **Topic:** `arrow-this`
- **Note:** Arrow functions capture outer `this`; use regular methods when object or DOM element binding is expected.

## Safe deep reads with optional chaining

- **Date:** 2026-12-15
- **Topic:** `optional-chain`
- **Note:** Use `obj?.user?.name ?? 'Guest'` to guard missing nested properties cleanly.

## CH-12-CALLBACKS-PROMISES&ASYNC review: async/await try/catch and parallel flows

- **Date:** 2026-12-18
- **Topic:** `ch-12-callbacks-promises&async-notes`
- **Note:** Reviewed `CH-12-CALLBACKS-PROMISES&ASYNC` focusing on async/await try/catch and parallel flows and clean ES6+ conventions.

## CH-06-FUNCTIONS DevTools debugging notes

- **Date:** 2026-12-18
- **Topic:** `ch-06-functions-debugging`
- **Note:** Logged quick breakpoint, network, and console checks for diagnosing issues in `CH-06-FUNCTIONS`.

## Map and Set vs plain objects

- **Date:** 2026-12-18
- **Topic:** `map-set`
- **Note:** Prefer `Map` for frequent dynamic add/delete keys or non-string keys, and `Set` for O(1) deduplication.

## CH-11-CLASSES-OBJECTS review: method binding and clean constructors

- **Date:** 2026-12-18
- **Topic:** `ch-11-classes-objects-notes`
- **Note:** Reviewed `CH-11-CLASSES-OBJECTS` focusing on method binding and clean constructors and clean ES6+ conventions.

## Checking response.ok in fetch

- **Date:** 2026-12-19
- **Topic:** `fetch-ok`
- **Note:** `fetch` only rejects on network failure—always verify `res.ok` before parsing HTTP 4xx/5xx responses.

## CH-10-PROJECT-1 DevTools debugging notes

- **Date:** 2026-12-19
- **Topic:** `ch-10-project-1-debugging`
- **Note:** Logged quick breakpoint, network, and console checks for diagnosing issues in `CH-10-PROJECT-1`.

## Semantic state with data attributes

- **Date:** 2026-12-20
- **Topic:** `dataset-attrs`
- **Note:** Store element metadata in `data-*` attributes and read via `el.dataset` rather than parsing class names.

## CH-01-INTRO-JS DevTools debugging notes

- **Date:** 2026-12-20
- **Topic:** `ch-01-intro-js-debugging`
- **Note:** Logged quick breakpoint, network, and console checks for diagnosing issues in `CH-01-INTRO-JS`.

## Guarding global keyboard listeners

- **Date:** 2026-12-20
- **Topic:** `keyboard-shortcuts`
- **Note:** Ignore shortcut keys when focus is inside `INPUT`, `TEXTAREA`, or `SELECT` elements.

## Debouncing live search handlers

- **Date:** 2026-12-26
- **Topic:** `debounce-input`
- **Note:** Delay rapid `input` events ~150–250ms or cancel prior work so UI filtering stays snappy.

## CH-07-(DOM-PART 1) modern JS idioms

- **Date:** 2026-12-26
- **Topic:** `ch-07-(dom-part 1)-patterns`
- **Note:** Noted modern idioms and cleanup opportunities relevant to `CH-07-(DOM-PART 1)` (querySelector caching and attributes).

## CH-10-PROJECT-1 edge-case checklist

- **Date:** 2026-12-26
- **Topic:** `ch-10-project-1-checks`
- **Note:** Recorded edge cases for `CH-10-PROJECT-1`: null elements, empty inputs, and rejected promises.

## CH-10-PROJECT-1 review: state resets and edge-case UI clicks

- **Date:** 2026-12-26
- **Topic:** `ch-10-project-1-notes`
- **Note:** Reviewed `CH-10-PROJECT-1` focusing on state resets and edge-case UI clicks and clean ES6+ conventions.

## Block scoping and the Temporal Dead Zone

- **Date:** 2026-12-29
- **Topic:** `let-const-tdz`
- **Note:** Default to `const`, use `let` only for reassignment, and avoid `var` to prevent function-scope leakage.

### Block scope, TDZ & closures (module boundary notes)

- **Date:** 2026-08-18
- **Area:** `es6/scoping`
- **Focus:** Applied module boundary notes review covering block scope, tdz & closures.

### Private fields & method binding (reflow & listener perf)

- **Date:** 2026-08-18
- **Area:** `es6/classes`
- **Focus:** Applied reflow & listener perf review covering private fields & method binding.

### Promise.allSettled & event loop (UI/input edge cases)

- **Date:** 2026-08-30
- **Area:** `async/promises`
- **Focus:** Applied UI/input edge cases review covering promise.allsettled & event loop.

### Non-mutating map/filter/reduce (UI/input edge cases)

- **Date:** 2026-08-30
- **Area:** `es6/arrays`
- **Focus:** Applied UI/input edge cases review covering non-mutating map/filter/reduce.

### Guarded localStorage & URL hash state (nullish & equality guards)

- **Date:** 2026-08-30
- **Area:** `storage/web-api`
- **Focus:** Applied nullish & equality guards review covering guarded localstorage & url hash state.

### Non-mutating map/filter/reduce (reflow & listener perf)

- **Date:** 2026-08-30
- **Area:** `es6/arrays`
- **Focus:** Applied reflow & listener perf review covering non-mutating map/filter/reduce.

### Query caching & DocumentFragment (module boundary notes)

- **Date:** 2026-08-30
- **Area:** `dom/selectors`
- **Focus:** Applied module boundary notes review covering query caching & documentfragment.

### Promise.allSettled & event loop (quick reference)

- **Date:** 2026-08-30
- **Area:** `async/promises`
- **Focus:** Applied quick reference review covering promise.allsettled & event loop.

### Block scope, TDZ & closures (quick reference)

- **Date:** 2026-08-30
- **Area:** `es6/scoping`
- **Focus:** Applied quick reference review covering block scope, tdz & closures.

### Query caching & DocumentFragment (revision checklist)

- **Date:** 2026-09-01
- **Area:** `dom/selectors`
- **Focus:** Applied revision checklist review covering query caching & documentfragment.

### Private fields & method binding (modern syntax notes)

- **Date:** 2026-09-01
- **Area:** `es6/classes`
- **Focus:** Applied modern syntax notes review covering private fields & method binding.

### Guarded localStorage & URL hash state (reflow & listener perf)

- **Date:** 2026-09-01
- **Area:** `storage/web-api`
- **Focus:** Applied reflow & listener perf review covering guarded localstorage & url hash state.

### ARIA state & focus sync (UI/input edge cases)

- **Date:** 2026-09-01
- **Area:** `dom/a11y`
- **Focus:** Applied UI/input edge cases review covering aria state & focus sync.

### Query caching & DocumentFragment (nullish & equality guards)

- **Date:** 2026-09-01
- **Area:** `dom/selectors`
- **Focus:** Applied nullish & equality guards review covering query caching & documentfragment.

### Private fields & method binding (cancellation & error path)

- **Date:** 2026-09-01
- **Area:** `es6/classes`
- **Focus:** Applied cancellation & error path review covering private fields & method binding.

### Block scope, TDZ & closures (cancellation & error path)

- **Date:** 2026-09-01
- **Area:** `es6/scoping`
- **Focus:** Applied cancellation & error path review covering block scope, tdz & closures.

### Query caching & DocumentFragment (UI/input edge cases)

- **Date:** 2026-09-01
- **Area:** `dom/selectors`
- **Focus:** Applied UI/input edge cases review covering query caching & documentfragment.

### Private fields & method binding (usage pattern notes)

- **Date:** 2026-09-01
- **Area:** `es6/classes`
- **Focus:** Applied usage pattern notes review covering private fields & method binding.

### Guarded localStorage & URL hash state (UI/input edge cases)

- **Date:** 2026-09-01
- **Area:** `storage/web-api`
- **Focus:** Applied UI/input edge cases review covering guarded localstorage & url hash state.

### Safe textContent & DOM escaping (usage pattern notes)

- **Date:** 2026-09-01
- **Area:** `dom/xss`
- **Focus:** Applied usage pattern notes review covering safe textcontent & dom escaping.

### Destructuring, spread & structuredClone (JSDoc param notes)

- **Date:** 2026-09-12
- **Area:** `es6/objects`
- **Focus:** Applied JSDoc param notes review covering destructuring, spread & structuredclone.

### Query caching & DocumentFragment (quick reference)

- **Date:** 2026-09-12
- **Area:** `dom/selectors`
- **Focus:** Applied quick reference review covering query caching & documentfragment.

### Destructuring, spread & structuredClone (DevTools console checks)

- **Date:** 2026-09-12
- **Area:** `es6/objects`
- **Focus:** Applied DevTools console checks review covering destructuring, spread & structuredclone.

### AbortController & res.ok checks (UI/input edge cases)

- **Date:** 2026-09-12
- **Area:** `async/fetch`
- **Focus:** Applied UI/input edge cases review covering abortcontroller & res.ok checks.

### Private fields & method binding (UI/input edge cases)

- **Date:** 2026-09-12
- **Area:** `es6/classes`
- **Focus:** Applied UI/input edge cases review covering private fields & method binding.

### Block scope, TDZ & closures (reflow & listener perf)

- **Date:** 2026-09-12
- **Area:** `es6/scoping`
- **Focus:** Applied reflow & listener perf review covering block scope, tdz & closures.

### Event delegation & keyboard guards (DevTools console checks)

- **Date:** 2026-09-12
- **Area:** `dom/events`
- **Focus:** Applied DevTools console checks review covering event delegation & keyboard guards.

### Destructuring, spread & structuredClone (reflow & listener perf)

- **Date:** 2026-09-12
- **Area:** `es6/objects`
- **Focus:** Applied reflow & listener perf review covering destructuring, spread & structuredclone.

### Destructuring, spread & structuredClone (nullish & equality guards)

- **Date:** 2026-09-12
- **Area:** `es6/objects`
- **Focus:** Applied nullish & equality guards review covering destructuring, spread & structuredclone.

### Safe textContent & DOM escaping (modern syntax notes)

- **Date:** 2026-09-12
- **Area:** `dom/xss`
- **Focus:** Applied modern syntax notes review covering safe textcontent & dom escaping.

### Pure-helper unit check patterns (usage pattern notes)

- **Date:** 2026-09-12
- **Area:** `qa/testing`
- **Focus:** Applied usage pattern notes review covering pure-helper unit check patterns.

### Query caching & DocumentFragment (modern syntax notes)

- **Date:** 2026-09-20
- **Area:** `dom/selectors`
- **Focus:** Applied modern syntax notes review covering query caching & documentfragment.

### Promise.allSettled & event loop (cancellation & error path)

- **Date:** 2026-09-20
- **Area:** `async/promises`
- **Focus:** Applied cancellation & error path review covering promise.allsettled & event loop.

### Promise.allSettled & event loop (module boundary notes)

- **Date:** 2026-09-20
- **Area:** `async/promises`
- **Focus:** Applied module boundary notes review covering promise.allsettled & event loop.

### Destructuring, spread & structuredClone (revision checklist)

- **Date:** 2026-09-20
- **Area:** `es6/objects`
- **Focus:** Applied revision checklist review covering destructuring, spread & structuredclone.

### Safe textContent & DOM escaping (DevTools console checks)

- **Date:** 2026-09-20
- **Area:** `dom/xss`
- **Focus:** Applied DevTools console checks review covering safe textcontent & dom escaping.

### Non-mutating map/filter/reduce (modern syntax notes)

- **Date:** 2026-09-20
- **Area:** `es6/arrays`
- **Focus:** Applied modern syntax notes review covering non-mutating map/filter/reduce.

### Guarded localStorage & URL hash state (JSDoc param notes)

- **Date:** 2026-09-20
- **Area:** `storage/web-api`
- **Focus:** Applied JSDoc param notes review covering guarded localstorage & url hash state.

### AbortController & res.ok checks (quick reference)

- **Date:** 2026-09-24
- **Area:** `async/fetch`
- **Focus:** Applied quick reference review covering abortcontroller & res.ok checks.

### Event delegation & keyboard guards (revision checklist)

- **Date:** 2026-09-24
- **Area:** `dom/events`
- **Focus:** Applied revision checklist review covering event delegation & keyboard guards.

### ARIA state & focus sync (revision checklist)

- **Date:** 2026-09-24
- **Area:** `dom/a11y`
- **Focus:** Applied revision checklist review covering aria state & focus sync.

### Pure-helper unit check patterns (reflow & listener perf)

- **Date:** 2026-09-24
- **Area:** `qa/testing`
- **Focus:** Applied reflow & listener perf review covering pure-helper unit check patterns.

### Non-mutating map/filter/reduce (nullish & equality guards)

- **Date:** 2026-09-24
- **Area:** `es6/arrays`
- **Focus:** Applied nullish & equality guards review covering non-mutating map/filter/reduce.

### Event delegation & keyboard guards (quick reference)

- **Date:** 2026-09-24
- **Area:** `dom/events`
- **Focus:** Applied quick reference review covering event delegation & keyboard guards.

### AbortController & res.ok checks (usage pattern notes)

- **Date:** 2026-09-24
- **Area:** `async/fetch`
- **Focus:** Applied usage pattern notes review covering abortcontroller & res.ok checks.

### Block scope, TDZ & closures (UI/input edge cases)

- **Date:** 2026-10-02
- **Area:** `es6/scoping`
- **Focus:** Applied UI/input edge cases review covering block scope, tdz & closures.

### Block scope, TDZ & closures (DevTools console checks)

- **Date:** 2026-10-02
- **Area:** `es6/scoping`
- **Focus:** Applied DevTools console checks review covering block scope, tdz & closures.

### Promise.allSettled & event loop (usage pattern notes)

- **Date:** 2026-10-02
- **Area:** `async/promises`
- **Focus:** Applied usage pattern notes review covering promise.allsettled & event loop.

### Destructuring, spread & structuredClone (UI/input edge cases)

- **Date:** 2026-10-06
- **Area:** `es6/objects`
- **Focus:** Applied UI/input edge cases review covering destructuring, spread & structuredclone.

### Safe textContent & DOM escaping (module boundary notes)

- **Date:** 2026-10-06
- **Area:** `dom/xss`
- **Focus:** Applied module boundary notes review covering safe textcontent & dom escaping.

### ARIA state & focus sync (reflow & listener perf)

- **Date:** 2026-10-06
- **Area:** `dom/a11y`
- **Focus:** Applied reflow & listener perf review covering aria state & focus sync.

### Pure-helper unit check patterns (revision checklist)

- **Date:** 2026-10-06
- **Area:** `qa/testing`
- **Focus:** Applied revision checklist review covering pure-helper unit check patterns.

### AbortController & res.ok checks (JSDoc param notes)

- **Date:** 2026-10-06
- **Area:** `async/fetch`
- **Focus:** Applied JSDoc param notes review covering abortcontroller & res.ok checks.

### AbortController & res.ok checks (reflow & listener perf)

- **Date:** 2026-10-06
- **Area:** `async/fetch`
- **Focus:** Applied reflow & listener perf review covering abortcontroller & res.ok checks.

### Guarded localStorage & URL hash state (DevTools console checks)

- **Date:** 2026-10-08
- **Area:** `storage/web-api`
- **Focus:** Applied DevTools console checks review covering guarded localstorage & url hash state.

### Event delegation & keyboard guards (usage pattern notes)

- **Date:** 2026-10-08
- **Area:** `dom/events`
- **Focus:** Applied usage pattern notes review covering event delegation & keyboard guards.

### Query caching & DocumentFragment (reflow & listener perf)

- **Date:** 2026-10-08
- **Area:** `dom/selectors`
- **Focus:** Applied reflow & listener perf review covering query caching & documentfragment.

### Private fields & method binding (revision checklist)

- **Date:** 2026-10-08
- **Area:** `es6/classes`
- **Focus:** Applied revision checklist review covering private fields & method binding.

### Non-mutating map/filter/reduce (cancellation & error path)

- **Date:** 2026-10-09
- **Area:** `es6/arrays`
- **Focus:** Applied cancellation & error path review covering non-mutating map/filter/reduce.

### Pure-helper unit check patterns (DevTools console checks)

- **Date:** 2026-10-09
- **Area:** `qa/testing`
- **Focus:** Applied DevTools console checks review covering pure-helper unit check patterns.

### AbortController & res.ok checks (revision checklist)

- **Date:** 2026-10-09
- **Area:** `async/fetch`
- **Focus:** Applied revision checklist review covering abortcontroller & res.ok checks.

### Pure-helper unit check patterns (quick reference)

- **Date:** 2026-10-09
- **Area:** `qa/testing`
- **Focus:** Applied quick reference review covering pure-helper unit check patterns.

### ARIA state & focus sync (cancellation & error path)

- **Date:** 2026-10-09
- **Area:** `dom/a11y`
- **Focus:** Applied cancellation & error path review covering aria state & focus sync.

### Safe textContent & DOM escaping (JSDoc param notes)

- **Date:** 2026-10-09
- **Area:** `dom/xss`
- **Focus:** Applied JSDoc param notes review covering safe textcontent & dom escaping.

### Destructuring, spread & structuredClone (usage pattern notes)

- **Date:** 2026-10-09
- **Area:** `es6/objects`
- **Focus:** Applied usage pattern notes review covering destructuring, spread & structuredclone.

### Safe textContent & DOM escaping (nullish & equality guards)

- **Date:** 2026-10-10
- **Area:** `dom/xss`
- **Focus:** Applied nullish & equality guards review covering safe textcontent & dom escaping.

### ARIA state & focus sync (modern syntax notes)

- **Date:** 2026-10-10
- **Area:** `dom/a11y`
- **Focus:** Applied modern syntax notes review covering aria state & focus sync.

### Safe textContent & DOM escaping (reflow & listener perf)

- **Date:** 2026-10-10
- **Area:** `dom/xss`
- **Focus:** Applied reflow & listener perf review covering safe textcontent & dom escaping.

### Pure-helper unit check patterns (modern syntax notes)

- **Date:** 2026-10-10
- **Area:** `qa/testing`
- **Focus:** Applied modern syntax notes review covering pure-helper unit check patterns.

### Non-mutating map/filter/reduce (usage pattern notes)

- **Date:** 2026-10-10
- **Area:** `es6/arrays`
- **Focus:** Applied usage pattern notes review covering non-mutating map/filter/reduce.

### Guarded localStorage & URL hash state (module boundary notes)

- **Date:** 2026-10-10
- **Area:** `storage/web-api`
- **Focus:** Applied module boundary notes review covering guarded localstorage & url hash state.

### Guarded localStorage & URL hash state (revision checklist)

- **Date:** 2026-10-25
- **Area:** `storage/web-api`
- **Focus:** Applied revision checklist review covering guarded localstorage & url hash state.

### ARIA state & focus sync (DevTools console checks)

- **Date:** 2026-10-25
- **Area:** `dom/a11y`
- **Focus:** Applied DevTools console checks review covering aria state & focus sync.

### Safe textContent & DOM escaping (quick reference)

- **Date:** 2026-10-25
- **Area:** `dom/xss`
- **Focus:** Applied quick reference review covering safe textcontent & dom escaping.

### Event delegation & keyboard guards (modern syntax notes)

- **Date:** 2026-10-25
- **Area:** `dom/events`
- **Focus:** Applied modern syntax notes review covering event delegation & keyboard guards.

### Promise.allSettled & event loop (revision checklist)

- **Date:** 2026-10-26
- **Area:** `async/promises`
- **Focus:** Applied revision checklist review covering promise.allsettled & event loop.

### Safe textContent & DOM escaping (revision checklist)

- **Date:** 2026-10-26
- **Area:** `dom/xss`
- **Focus:** Applied revision checklist review covering safe textcontent & dom escaping.

### Promise.allSettled & event loop (JSDoc param notes)

- **Date:** 2026-10-26
- **Area:** `async/promises`
- **Focus:** Applied JSDoc param notes review covering promise.allsettled & event loop.

### Block scope, TDZ & closures (revision checklist)

- **Date:** 2026-10-26
- **Area:** `es6/scoping`
- **Focus:** Applied revision checklist review covering block scope, tdz & closures.

### Event delegation & keyboard guards (cancellation & error path)

- **Date:** 2026-10-26
- **Area:** `dom/events`
- **Focus:** Applied cancellation & error path review covering event delegation & keyboard guards.

### Event delegation & keyboard guards (reflow & listener perf)

- **Date:** 2026-10-26
- **Area:** `dom/events`
- **Focus:** Applied reflow & listener perf review covering event delegation & keyboard guards.

### Guarded localStorage & URL hash state (cancellation & error path)

- **Date:** 2026-10-26
- **Area:** `storage/web-api`
- **Focus:** Applied cancellation & error path review covering guarded localstorage & url hash state.

### Non-mutating map/filter/reduce (JSDoc param notes)

- **Date:** 2026-10-31
- **Area:** `es6/arrays`
- **Focus:** Applied JSDoc param notes review covering non-mutating map/filter/reduce.

### Pure-helper unit check patterns (cancellation & error path)

- **Date:** 2026-10-31
- **Area:** `qa/testing`
- **Focus:** Applied cancellation & error path review covering pure-helper unit check patterns.

### AbortController & res.ok checks (modern syntax notes)

- **Date:** 2026-10-31
- **Area:** `async/fetch`
- **Focus:** Applied modern syntax notes review covering abortcontroller & res.ok checks.

### Destructuring, spread & structuredClone (modern syntax notes)

- **Date:** 2026-10-31
- **Area:** `es6/objects`
- **Focus:** Applied modern syntax notes review covering destructuring, spread & structuredclone.

### Query caching & DocumentFragment (cancellation & error path)

- **Date:** 2026-11-01
- **Area:** `dom/selectors`
- **Focus:** Applied cancellation & error path review covering query caching & documentfragment.

### Private fields & method binding (JSDoc param notes)

- **Date:** 2026-11-01
- **Area:** `es6/classes`
- **Focus:** Applied JSDoc param notes review covering private fields & method binding.

### Non-mutating map/filter/reduce (module boundary notes)

- **Date:** 2026-11-01
- **Area:** `es6/arrays`
- **Focus:** Applied module boundary notes review covering non-mutating map/filter/reduce.

### Safe textContent & DOM escaping (cancellation & error path)

- **Date:** 2026-11-05
- **Area:** `dom/xss`
- **Focus:** Applied cancellation & error path review covering safe textcontent & dom escaping.

### Private fields & method binding (quick reference)

- **Date:** 2026-11-09
- **Area:** `es6/classes`
- **Focus:** Applied quick reference review covering private fields & method binding.

### Guarded localStorage & URL hash state (quick reference)

- **Date:** 2026-11-09
- **Area:** `storage/web-api`
- **Focus:** Applied quick reference review covering guarded localstorage & url hash state.

### Query caching & DocumentFragment (DevTools console checks)

- **Date:** 2026-11-09
- **Area:** `dom/selectors`
- **Focus:** Applied DevTools console checks review covering query caching & documentfragment.

### Destructuring, spread & structuredClone (cancellation & error path)

- **Date:** 2026-11-09
- **Area:** `es6/objects`
- **Focus:** Applied cancellation & error path review covering destructuring, spread & structuredclone.

### Non-mutating map/filter/reduce (revision checklist)

- **Date:** 2026-11-09
- **Area:** `es6/arrays`
- **Focus:** Applied revision checklist review covering non-mutating map/filter/reduce.

### Query caching & DocumentFragment (usage pattern notes)

- **Date:** 2026-11-13
- **Area:** `dom/selectors`
- **Focus:** Applied usage pattern notes review covering query caching & documentfragment.

### ARIA state & focus sync (quick reference)

- **Date:** 2026-11-13
- **Area:** `dom/a11y`
- **Focus:** Applied quick reference review covering aria state & focus sync.

### Event delegation & keyboard guards (UI/input edge cases)

- **Date:** 2026-11-13
- **Area:** `dom/events`
- **Focus:** Applied UI/input edge cases review covering event delegation & keyboard guards.

### Promise.allSettled & event loop (reflow & listener perf)

- **Date:** 2026-11-13
- **Area:** `async/promises`
- **Focus:** Applied reflow & listener perf review covering promise.allsettled & event loop.

### Private fields & method binding (nullish & equality guards)

- **Date:** 2026-11-13
- **Area:** `es6/classes`
- **Focus:** Applied nullish & equality guards review covering private fields & method binding.

### Event delegation & keyboard guards (module boundary notes)

- **Date:** 2026-11-13
- **Area:** `dom/events`
- **Focus:** Applied module boundary notes review covering event delegation & keyboard guards.

### AbortController & res.ok checks (module boundary notes)

- **Date:** 2026-11-13
- **Area:** `async/fetch`
- **Focus:** Applied module boundary notes review covering abortcontroller & res.ok checks.

### Pure-helper unit check patterns (nullish & equality guards)

- **Date:** 2026-11-19
- **Area:** `qa/testing`
- **Focus:** Applied nullish & equality guards review covering pure-helper unit check patterns.

### Block scope, TDZ & closures (nullish & equality guards)

- **Date:** 2026-11-19
- **Area:** `es6/scoping`
- **Focus:** Applied nullish & equality guards review covering block scope, tdz & closures.

### ARIA state & focus sync (module boundary notes)

- **Date:** 2026-11-19
- **Area:** `dom/a11y`
- **Focus:** Applied module boundary notes review covering aria state & focus sync.

### Guarded localStorage & URL hash state (modern syntax notes)

- **Date:** 2026-11-19
- **Area:** `storage/web-api`
- **Focus:** Applied modern syntax notes review covering guarded localstorage & url hash state.

### Destructuring, spread & structuredClone (module boundary notes)

- **Date:** 2026-11-23
- **Area:** `es6/objects`
- **Focus:** Applied module boundary notes review covering destructuring, spread & structuredclone.

### Pure-helper unit check patterns (module boundary notes)

- **Date:** 2026-11-23
- **Area:** `qa/testing`
- **Focus:** Applied module boundary notes review covering pure-helper unit check patterns.

### Promise.allSettled & event loop (modern syntax notes)

- **Date:** 2026-11-23
- **Area:** `async/promises`
- **Focus:** Applied modern syntax notes review covering promise.allsettled & event loop.

### Private fields & method binding (module boundary notes)

- **Date:** 2026-11-23
- **Area:** `es6/classes`
- **Focus:** Applied module boundary notes review covering private fields & method binding.

### Event delegation & keyboard guards (nullish & equality guards)

- **Date:** 2026-11-23
- **Area:** `dom/events`
- **Focus:** Applied nullish & equality guards review covering event delegation & keyboard guards.

### AbortController & res.ok checks (nullish & equality guards)

- **Date:** 2026-11-26
- **Area:** `async/fetch`
- **Focus:** Applied nullish & equality guards review covering abortcontroller & res.ok checks.

### Safe textContent & DOM escaping (UI/input edge cases)

- **Date:** 2026-11-26
- **Area:** `dom/xss`
- **Focus:** Applied UI/input edge cases review covering safe textcontent & dom escaping.

### ARIA state & focus sync (JSDoc param notes)

- **Date:** 2026-11-26
- **Area:** `dom/a11y`
- **Focus:** Applied JSDoc param notes review covering aria state & focus sync.

### Guarded localStorage & URL hash state (usage pattern notes)

- **Date:** 2026-11-26
- **Area:** `storage/web-api`
- **Focus:** Applied usage pattern notes review covering guarded localstorage & url hash state.

### Promise.allSettled & event loop (DevTools console checks)

- **Date:** 2026-11-26
- **Area:** `async/promises`
- **Focus:** Applied DevTools console checks review covering promise.allsettled & event loop.

### Pure-helper unit check patterns (UI/input edge cases)

- **Date:** 2026-11-26
- **Area:** `qa/testing`
- **Focus:** Applied UI/input edge cases review covering pure-helper unit check patterns.

### Block scope, TDZ & closures (usage pattern notes)

- **Date:** 2026-11-30
- **Area:** `es6/scoping`
- **Focus:** Applied usage pattern notes review covering block scope, tdz & closures.

### AbortController & res.ok checks (DevTools console checks)

- **Date:** 2026-12-01
- **Area:** `async/fetch`
- **Focus:** Applied DevTools console checks review covering abortcontroller & res.ok checks.

### Event delegation & keyboard guards (JSDoc param notes)

- **Date:** 2026-12-06
- **Area:** `dom/events`
- **Focus:** Applied JSDoc param notes review covering event delegation & keyboard guards.

### Promise.allSettled & event loop (nullish & equality guards)

- **Date:** 2026-12-06
- **Area:** `async/promises`
- **Focus:** Applied nullish & equality guards review covering promise.allsettled & event loop.

### ARIA state & focus sync (nullish & equality guards)

- **Date:** 2026-12-06
- **Area:** `dom/a11y`
- **Focus:** Applied nullish & equality guards review covering aria state & focus sync.

### Pure-helper unit check patterns (JSDoc param notes)

- **Date:** 2026-12-06
- **Area:** `qa/testing`
- **Focus:** Applied JSDoc param notes review covering pure-helper unit check patterns.

### Private fields & method binding (DevTools console checks)

- **Date:** 2026-12-06
- **Area:** `es6/classes`
- **Focus:** Applied DevTools console checks review covering private fields & method binding.

### Block scope, TDZ & closures (JSDoc param notes)

- **Date:** 2026-12-14
- **Area:** `es6/scoping`
- **Focus:** Applied JSDoc param notes review covering block scope, tdz & closures.

### Non-mutating map/filter/reduce (DevTools console checks)

- **Date:** 2026-12-14
- **Area:** `es6/arrays`
- **Focus:** Applied DevTools console checks review covering non-mutating map/filter/reduce.

### Block scope, TDZ & closures (modern syntax notes)

- **Date:** 2026-12-14
- **Area:** `es6/scoping`
- **Focus:** Applied modern syntax notes review covering block scope, tdz & closures.

### AbortController & res.ok checks (cancellation & error path)

- **Date:** 2026-12-18
- **Area:** `async/fetch`
- **Focus:** Applied cancellation & error path review covering abortcontroller & res.ok checks.

### Query caching & DocumentFragment (JSDoc param notes)

- **Date:** 2026-12-18
- **Area:** `dom/selectors`
- **Focus:** Applied JSDoc param notes review covering query caching & documentfragment.

### ARIA state & focus sync (usage pattern notes)

- **Date:** 2026-12-18
- **Area:** `dom/a11y`
- **Focus:** Applied usage pattern notes review covering aria state & focus sync.

### Non-mutating map/filter/reduce (quick reference)

- **Date:** 2026-12-18
- **Area:** `es6/arrays`
- **Focus:** Applied quick reference review covering non-mutating map/filter/reduce.

### Destructuring, spread & structuredClone (quick reference)

- **Date:** 2026-12-18
- **Area:** `es6/objects`
- **Focus:** Applied quick reference review covering destructuring, spread & structuredclone.

### Block scope, TDZ & closures (module boundary notes)

- **Date:** 2026-12-29
- **Area:** `es6/scoping`
- **Focus:** Applied module boundary notes review covering block scope, tdz & closures.

### Private fields & method binding (reflow & listener perf)

- **Date:** 2026-12-29
- **Area:** `es6/classes`
- **Focus:** Applied reflow & listener perf review covering private fields & method binding.

### Promise.allSettled & event loop (UI/input edge cases)

- **Date:** 2026-12-29
- **Area:** `async/promises`
- **Focus:** Applied UI/input edge cases review covering promise.allsettled & event loop.

### Non-mutating map/filter/reduce (UI/input edge cases)

- **Date:** 2026-12-29
- **Area:** `es6/arrays`
- **Focus:** Applied UI/input edge cases review covering non-mutating map/filter/reduce.

