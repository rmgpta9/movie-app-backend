class ErrorHandler extends Error {
  constructor(message, statusCode, errors, stack) {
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

export default ErrorHandler;
