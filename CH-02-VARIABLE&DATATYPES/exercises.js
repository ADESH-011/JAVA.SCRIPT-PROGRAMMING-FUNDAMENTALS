// Chapter 02 Practice Exercises: Variables, Scope & Primitive Immutability

function createProfile(name, age, skills = []) {
    return Object.freeze({
        name,
        age,
        skills: Object.freeze([...skills]),
        isAdult: age >= 18
    });
}

function swapValues(a, b) {
    let first = a;
    let second = b;
    [first, second] = [second, first];
    return [first, second];
}

function demonstrateShadowing(outerValue) {
    let val = outerValue;
    {
        let val = `${outerValue}-inner`;
        if (val.length === 0) return "";
    }
    return val;
}

if (typeof module !== "undefined") {
    module.exports = { createProfile, swapValues, demonstrateShadowing };
}
