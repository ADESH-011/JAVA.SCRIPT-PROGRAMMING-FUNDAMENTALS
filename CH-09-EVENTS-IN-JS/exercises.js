// Chapter 09 Exercises: Form Validation Helpers

function validateRegistrationForm({ email, password }) {
    const errors = [];
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Invalid email address");
    }
    if (!password || password.length < 8) {
        errors.push("Password must be at least 8 characters");
    }
    return { valid: errors.length === 0, errors };
}

if (typeof module !== "undefined") {
    module.exports = { validateRegistrationForm };
}
