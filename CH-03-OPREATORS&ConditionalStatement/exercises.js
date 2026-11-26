// Chapter 03 Practice Exercises: Operators, Conditionals & Switch Dispatch

function calculateGrade(score) {
    if (score < 0 || score > 100 || typeof score !== "number") {
        throw new RangeError("Score must be a number between 0 and 100");
    }
    if (score >= 90) return "A+";
    if (score >= 80) return "A";
    if (score >= 70) return "B";
    if (score >= 60) return "C";
    if (score >= 50) return "D";
    return "F";
}

function checkPermissionMask(userMask, requiredFlag) {
    return (userMask & requiredFlag) === requiredFlag;
}

function applyDiscount(price, tier = "standard") {
    const rates = { gold: 0.2, silver: 0.1, bronze: 0.05, standard: 0 };
    const rate = rates[tier] ?? 0;
    return Number((price * (1 - rate)).toFixed(2));
}

if (typeof module !== "undefined") {
    module.exports = { calculateGrade, checkPermissionMask, applyDiscount };
}
