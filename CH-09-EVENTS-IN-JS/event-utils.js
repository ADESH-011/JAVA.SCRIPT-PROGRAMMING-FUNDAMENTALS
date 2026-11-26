// Reusable EventBus, Debounce, and Throttle Helpers

class EventBus {
    constructor() {
        this.listeners = new Map();
    }

    on(eventName, handler) {
        if (!this.listeners.has(eventName)) {
            this.listeners.set(eventName, new Set());
        }
        this.listeners.get(eventName).add(handler);
        return () => this.off(eventName, handler);
    }

    off(eventName, handler) {
        this.listeners.get(eventName)?.delete(handler);
    }

    emit(eventName, payload) {
        const handlers = this.listeners.get(eventName);
        if (!handlers) return 0;
        for (const fn of handlers) fn(payload);
        return handlers.size;
    }
}

function debounce(fn, delayMs) {
    let timer = null;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delayMs);
    };
}

if (typeof module !== "undefined") {
    module.exports = { EventBus, debounce };
}
