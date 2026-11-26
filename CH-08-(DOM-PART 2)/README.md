# Chapter 08: DOM Manipulation — Part 2

> **Overview**  
> Mastering attribute management (`getAttribute`, `setAttribute`), dynamic styling (`style`, `classList`), creating/removing DOM nodes, and high-performance batch updates with `DocumentFragment`.

---

## 📑 Table of Contents
- [1. Attributes & Dataset Properties](#1-attributes--dataset-properties)
- [2. Styling & `classList` API](#2-styling--classlist-api)
- [3. Creating, Inserting & Removing Nodes](#3-creating-inserting--removing-nodes)

---

## 1. Attributes & Dataset Properties
- `el.getAttribute("href")` / `el.setAttribute("disabled", "")` / `el.removeAttribute("disabled")`
- Custom attributes prefixed with `data-*` are exposed directly via `el.dataset.*` in camelCase.

## 2. Styling & `classList` API
Prefer toggling CSS classes instead of assigning inline styles everywhere:
```javascript
card.classList.add("highlighted");
card.classList.remove("hidden");
card.classList.toggle("active");
```

---

## 3. Creating, Inserting & Removing Nodes

- `document.createElement(tag)` creates a detached element node.
- Modern insertion methods: `parent.append(...)`, `parent.prepend(...)`, `node.before(...)`, `node.after(...)`, `node.remove()`.
- Always batch multiple new nodes inside `document.createDocumentFragment()` to avoid repeated layout reflows, and escape untrusted text with `textContent` to prevent XSS.
