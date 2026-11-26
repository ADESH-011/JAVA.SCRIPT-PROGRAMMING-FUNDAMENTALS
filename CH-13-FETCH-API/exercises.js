// Chapter 13 Exercise: TTL Response Cache Wrapper

class CachedFetcher {
    constructor(client, ttlMs = 1000) {
        this.client = client;
        this.ttlMs = ttlMs;
        this.cache = new Map();
    }

    async fetchJson(path) {
        const now = Date.now();
        const cached = this.cache.get(path);
        if (cached && now - cached.ts < this.ttlMs) {
            return { data: cached.data, fromCache: true };
        }
        const data = await this.client.get(path);
        this.cache.set(path, { data, ts: now });
        return { data, fromCache: false };
    }
}

if (typeof module !== "undefined") {
    module.exports = { CachedFetcher };
}
