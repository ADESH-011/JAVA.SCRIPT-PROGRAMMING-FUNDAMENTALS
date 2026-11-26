// Custom Domain Error Classes extending built-in Error

class AppError extends Error {
    constructor(message, code = "INTERNAL_ERROR", statusCode = 500) {
        super(message);
        this.name = this.constructor.name;
        this.code = code;
        this.statusCode = statusCode;
    }
}

class ValidationError extends AppError {
    constructor(message) {
        super(message, "VALIDATION_ERROR", 400);
    }
}

class NotFoundError extends AppError {
    constructor(resource) {
        super(`${resource} was not found`, "NOT_FOUND", 404);
    }
}

if (typeof module !== "undefined") {
    module.exports = { AppError, ValidationError, NotFoundError };
}
