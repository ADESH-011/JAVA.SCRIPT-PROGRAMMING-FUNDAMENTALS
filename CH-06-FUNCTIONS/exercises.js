// Chapter 06 Practice Exercises: Closures, Memoization, Currying & Pipe

function memoize(fn) {
    const cache = new Map();
    return function (...args) {
        const key = JSON.stringify(args);
        if (cache.has(key)) return cache.get(key);
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
}

function curryAdd(a) {
    return (b) => (c) => a + b + c;
}

function pipe(...fns) {
    return (initial) => fns.reduce((val, fn) => fn(val), initial);
}

if (typeof module !== "undefined") {
    module.exports = { memoize, curryAdd, pipe };
}
