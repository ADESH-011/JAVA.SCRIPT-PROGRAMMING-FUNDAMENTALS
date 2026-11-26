// Resilient Fetch Wrapper with Query Builder, JSON Validation & AbortController Timeout

function buildUrl(baseUrl, params = {}) {
    const url = new URL(baseUrl);
    for (const [k, v] of Object.entries(params)) {
        if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
    }
    return url.toString();
}

class HttpClient {
    constructor(baseUrl, fetchImpl = globalThis.fetch, defaultTimeoutMs = 5000) {
        this.baseUrl = baseUrl.replace(/\/+$/, "");
        this.fetchImpl = fetchImpl;
        this.defaultTimeoutMs = defaultTimeoutMs;
    }

    async request(path, { method = "GET", params, body, headers = {}, timeoutMs = this.defaultTimeoutMs } = {}) {
        const targetUrl = buildUrl(`${this.baseUrl}${path}`, params);
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);

        try {
            const res = await this.fetchImpl(targetUrl, {
                method,
                headers: { "Content-Type": "application/json", ...headers },
                body: body !== undefined ? JSON.stringify(body) : undefined,
                signal: controller.signal
            });
            if (!res.ok) {
                throw new Error(`HTTP Error ${res.status}`);
            }
            return await res.json();
        } finally {
            clearTimeout(timer);
        }
    }

    get(path, opts = {}) { return this.request(path, { ...opts, method: "GET" }); }
    post(path, body, opts = {}) { return this.request(path, { ...opts, method: "POST", body }); }
}

if (typeof module !== "undefined") {
    module.exports = { buildUrl, HttpClient };
}
