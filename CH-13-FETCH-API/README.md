# Chapter 13: Fetch API & Modern Networking

> **Overview**  
> Interacting with REST APIs using `fetch()`, constructing URLs, checking `response.ok`, parsing JSON streams, sending `POST` payloads, and cancelling hanging requests with `AbortController`.

---

## 📑 Table of Contents
- [1. Fetch Request Lifecycle](#1-fetch-request-lifecycle)
- [2. HTTP Methods, Status Codes & Headers](#2-http-methods-status-codes--headers)
- [3. Timeouts & Cancellation with AbortController](#3-timeouts--cancellation-with-abortcontroller)

---

## 1. Fetch Request Lifecycle
```
fetch(url, options) ──▶ Promise<Response> (Headers arrived)
                           │
                           ├── if (!response.ok) throw Error
                           ▼
                       response.json() ──▶ Promise<ParsedData>
```

## 2. HTTP Methods, Status Codes & Headers
- **GET** (Retrieve), **POST** (Create), **PUT/PATCH** (Update), **DELETE** (Remove).
- Crucial quirk: `fetch()` only rejects on **network failure** — HTTP `404` or `500` responses still resolve with `response.ok === false`!

---

## 3. Timeouts & Cancellation with `AbortController`
Attach `signal: controller.signal` to `fetch()` options and call `controller.abort()` inside `setTimeout` (or when a user navigates away) to prevent leaked pending network sockets.
