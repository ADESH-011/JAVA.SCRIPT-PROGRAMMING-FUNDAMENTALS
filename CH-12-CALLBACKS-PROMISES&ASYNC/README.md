# Chapter 12: Asynchronous JavaScript

> **Overview**  
> Mastering concurrency in single-threaded JavaScript: callback patterns, Promise states, `async`/`await`, error handling, concurrency pools, and the Event Loop execution model.

---

## 📑 Table of Contents
- [1. Callbacks & Inversion of Control](#1-callbacks--inversion-of-control)
- [2. Promises & Combinators](#2-promises--combinators)
- [3. The Event Loop: Microtasks vs Macrotasks](#3-the-event-loop-microtasks-vs-macrotasks)

---

## 1. Callbacks & Inversion of Control
Deeply nested error-first callbacks create brittle control flow ("callback hell"). Promises invert control cleanly via composable `.then().catch().finally()` chains.

## 2. Event Loop Execution Order
```
Call Stack (Synchronous)
   │
   ▼ (Empty)
Microtask Queue (Promise.then, queueMicrotask)  <── Drained completely BEFORE next Macrotask!
   │
   ▼
Macrotask Queue (setTimeout, setInterval, I/O)
```

---

## 3. Promise Combinators
- `Promise.all(iter)`: Resolves when all fulfill; fast-fails if any rejects.
- `Promise.allSettled(iter)`: Always returns `{ status, value | reason }` for every promise.
- `Promise.race(iter)`: Settles with whichever promise finishes first (great for timeouts).
- `Promise.any(iter)`: Resolves with the first fulfilled promise (ignores individual rejections).
