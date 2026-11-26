# Chapter 07: DOM Manipulation — Part 1

> **Overview**  
> Complete handbook covering the browser Document Object Model (DOM): node hierarchies, element selection APIs (`getElementById`, `querySelector`, `querySelectorAll`), collection types (`HTMLCollection` vs `NodeList`), and safe content inspection (`textContent` vs `innerText` vs `innerHTML`).

---

## 📑 Table of Contents
- [1. The Document Object Model Tree](#1-the-document-object-model-tree)
- [2. Element Selection Methods](#2-element-selection-methods)
- [3. DOM Properties & Tree Traversal](#3-dom-properties--tree-traversal)

---

## 1. The Document Object Model Tree

```
window
 └── document
      └── <html>
           ├── <head> (<title>, <meta>, <link>)
           └── <body>
                ├── <header id="page-header">
                └── <main id="content-root">
```

## 2. Element Selection Methods

| Method | Return Type | Live Collection? | CSS Selector? |
|---|---|---|---|
| `document.getElementById(id)` | `Element \| null` | No | No |
| `document.getElementsByClassName(cls)` | `HTMLCollection` | Yes | No |
| `document.getElementsByTagName(tag)` | `HTMLCollection` | Yes | No |
| `document.querySelector(sel)` | `Element \| null` | No | Yes |
| `document.querySelectorAll(sel)` | `NodeList` | Static | Yes |

---

## 3. DOM Properties & Tree Traversal

- **`tagName`**: Returns uppercase HTML tag string (`"DIV"`, `"UL"`).
- **`textContent`**: Fast, returns all raw text inside node including hidden elements; avoids HTML parsing (safe against XSS).
- **`innerText`**: Aware of CSS styling/visibility; triggers reflow calculation.
- **`innerHTML`**: Parses/returns HTML markup; never inject untrusted strings directly.
- **Traversal**: Use `parentElement`, `children`, `firstElementChild`, `lastElementChild`, `nextElementSibling` to skip whitespace text nodes.
