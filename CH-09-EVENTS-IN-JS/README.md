# Chapter 09: Events in JavaScript

> **Overview**  
> Understanding browser event models, `addEventListener`, event objects, capturing vs bubbling propagation, `stopPropagation()`, `preventDefault()`, and scalable event delegation.

---

## 📑 Table of Contents
- [1. Event Listeners & The Event Object](#1-event-listeners--the-event-object)
- [2. Event Propagation: Capturing & Bubbling](#2-event-propagation-capturing--bubbling)
- [3. Event Delegation Pattern](#3-event-delegation-pattern)

---

## 1. Event Listeners & The Event Object
Always register behavior with `element.addEventListener(type, listener)` rather than inline `onclick` HTML attributes so multiple handlers can coexist cleanly.

## 2. Event Propagation: Capturing & Bubbling

```
1. Capturing Phase: window -> document -> body -> parent
2. Target Phase:    button (event.target)
3. Bubbling Phase:  button -> parent -> body -> document -> window
```

Use `event.stopPropagation()` sparingly when parent listeners should not fire.

---

## 3. Event Delegation Pattern
Instead of attaching 100 listeners to 100 list items, attach **one** listener to their common `<ul>` parent and inspect `event.target.closest("button")` or `data-*` attributes. This saves memory and automatically supports dynamically inserted child elements.
