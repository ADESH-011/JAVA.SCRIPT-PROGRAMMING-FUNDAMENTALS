// Chapter 05 Practice Exercises: Array Manipulation & Higher-Order Transforms

function uniqueElements(arr) {
    return [...new Set(arr)];
}

function chunkArray(arr, size) {
    if (size <= 0) throw new RangeError("Chunk size must be positive");
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
        chunks.push(arr.slice(i, i + size));
    }
    return chunks;
}

function groupByKey(items, key) {
    return items.reduce((acc, item) => {
        const groupKey = item[key] ?? "other";
        if (!acc[groupKey]) acc[groupKey] = [];
        acc[groupKey].push(item);
        return acc;
    }, {});
}

if (typeof module !== "undefined") {
    module.exports = { uniqueElements, chunkArray, groupByKey };
}
