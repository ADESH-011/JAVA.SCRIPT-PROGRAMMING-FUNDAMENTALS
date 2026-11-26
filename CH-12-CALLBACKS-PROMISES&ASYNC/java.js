//^                                                CHAPTER 12: CALLBACKS, PROMISES & ASYNC/AWAIT                                                            //

function fetchWithCallback(id, callback) {
    setTimeout(() => {
        if (!id) return callback(new Error("Missing ID"), null);
        callback(null, { id, status: "ok" });
    }, 5);
}

function delay(ms, value) {
    return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function fetchUserProfile(userId) {
    if (!userId) throw new Error("userId is required");
    const profile = await delay(5, { userId, role: "student" });
    const courses = await delay(5, ["CS101", "MATH201"]);
    return { ...profile, courses };
}

async function fetchParallelSummary(ids) {
    const tasks = ids.map((id) => delay(5, { id, loaded: true }));
    return Promise.all(tasks);
}

if (typeof module !== "undefined") {
    module.exports = { fetchWithCallback, delay, fetchUserProfile, fetchParallelSummary };
}
