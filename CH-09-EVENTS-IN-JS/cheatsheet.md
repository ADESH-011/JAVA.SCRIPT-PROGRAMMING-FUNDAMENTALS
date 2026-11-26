# Chapter 09 Quick Reference
- Avoid heavy work on high-frequency `scroll` / `input` events — apply `debounce` or `throttle`.
- Prefer `event.target.closest(".selector")` inside delegated handlers.
