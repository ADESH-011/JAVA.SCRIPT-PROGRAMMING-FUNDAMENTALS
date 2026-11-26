// Reusable Classic Data Structures Implemented with ES6 Classes

class Stack {
    #items = [];
    push(val) { this.#items.push(val); return this.size(); }
    pop() { return this.#items.pop(); }
    peek() { return this.#items[this.#items.length - 1]; }
    size() { return this.#items.length; }
}

class LRUCache {
    constructor(capacity = 3) {
        this.capacity = capacity;
        this.map = new Map();
    }
    get(key) {
        if (!this.map.has(key)) return undefined;
        const val = this.map.get(key);
        this.map.delete(key);
        this.map.set(key, val);
        return val;
    }
    put(key, val) {
        if (this.map.has(key)) this.map.delete(key);
        this.map.set(key, val);
        if (this.map.size > this.capacity) {
            const oldestKey = this.map.keys().next().value;
            this.map.delete(oldestKey);
        }
    }
}

if (typeof module !== "undefined") {
    module.exports = { Stack, LRUCache };
}
