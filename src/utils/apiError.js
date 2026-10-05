class ApiError extends Error {
  constructor(statusCode = 500, message, errors = [], stack) {
    super(message); //call super class constructor error class got message

    this.statusCode = statusCode;
    this.errors = errors;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export default ApiError;
