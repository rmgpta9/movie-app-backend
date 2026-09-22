class ErrorHandler extends Error {
  constructor(message, statusCode) {
    super(message); //call super class constructor error class got message

    this.statusCode = statusCode;
  }
}

export default ErrorHandler;
