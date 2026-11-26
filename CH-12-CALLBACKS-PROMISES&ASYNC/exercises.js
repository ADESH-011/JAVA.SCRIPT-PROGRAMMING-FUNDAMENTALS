// Chapter 12 Exercise: Parallel Task Aggregator with Safe Partial Failures

async function settleSafely(promiseFns) {
    const settled = await Promise.allSettled(promiseFns.map((fn) => fn()));
    return {
        succeeded: settled.filter((r) => r.status === "fulfilled").map((r) => r.value),
        failed: settled.filter((r) => r.status === "rejected").map((r) => r.reason.message)
    };
}

if (typeof module !== "undefined") {
    module.exports = { settleSafely };
}
