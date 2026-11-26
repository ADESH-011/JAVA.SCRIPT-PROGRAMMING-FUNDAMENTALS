# Chapter 11: Classes & Object-Oriented JavaScript

> **Overview**  
> Deep dive into JavaScript prototypes, ES6 `class` syntax, constructor initialization, inheritance via `extends` and `super`, private `#fields`, getters/setters, polymorphism, and structured error hierarchies.

---

## 📑 Table of Contents
- [1. Prototypes & The `this` Context](#1-prototypes--the-this-context)
- [2. ES6 Classes, Inheritance & Encapsulation](#2-es6-classes-inheritance--encapsulation)
- [3. Error Handling & Custom Exceptions](#3-error-handling--custom-exceptions)

---

## 1. Prototypes & The `this` Context
```
instance (s1) ──▶ Student.prototype ──▶ Person.prototype ──▶ Object.prototype ──▶ null
```

## 2. ES6 Classes, Inheritance & Encapsulation
- Always call `super(...)` before referencing `this` inside a subclass constructor.
- Prefix private properties with `#` (e.g. `#balance`) so external code cannot mutate internal invariants directly.
- Define `static` helpers for utility functions tied to the class rather than an individual instance.

---

## 3. Error Handling & Custom Exceptions
Extend the native `Error` class (`class ValidationError extends AppError`) to carry domain-specific error codes and HTTP statuses cleanly up the call stack into `try { ... } catch (err) { ... }`.
