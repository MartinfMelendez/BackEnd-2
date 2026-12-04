class APIError extends Error {
    constructor(message, statusCode, details = null) {
        super(message);
        this.name = "APIError";
        this.statusCode = statusCode;
        this.details = details;
    }
}

export default APIError;