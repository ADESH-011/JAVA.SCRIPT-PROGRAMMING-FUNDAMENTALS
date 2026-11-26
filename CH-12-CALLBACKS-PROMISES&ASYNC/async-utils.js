// Advanced Async Helpers: Timeout Guard, Exponential Backoff Retry & Concurrency Pool

function withTimeout(promise, ms, label = "Operation") {
    let timer;
    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
    });
    return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function retryAsync(fn, retries = 3, baseDelayMs = 10) {
    let lastError;
    for (let attempt = 0; attempt < retries; attempt++) {
        try {
            return await fn();
        } catch (err) {
            lastError = err;
            if (attempt < retries - 1) {
                await new Promise((r) => setTimeout(r, baseDelayMs * (2 ** attempt)));
            }
        }
    }
    throw lastError;
}

async function runWithConcurrency(tasks, limit = 2) {
    const results = new Array(tasks.length);
    let nextIdx = 0;
    async function worker() {
        while (nextIdx < tasks.length) {
            const current = nextIdx++;
            results[current] = await tasks[current]();
        }
    }
    await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
    return results;
}

if (typeof module !== "undefined") {
    module.exports = { withTimeout, retryAsync, runWithConcurrency };
}
