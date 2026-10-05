import multer from "multer";

const errorMiddleware = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    err.statusCode = 400;
    if (err.code === "LIMIT_FILE_SIZE") err.message = "File must be under 2 MB";
  }

  err.message = err.message || "Internal Server Error";
  err.statusCode = err.statusCode || 500;
  return res
    .status(err.statusCode)
    .json({ isSuccess: false, message: err.message });
};
// try catch function

const TryCatch = (passedFunction) => async (req, res, next) => {
  try {
    await passedFunction(req, res, next);
  } catch (error) {
    next(error);
  }
};

export { errorMiddleware, TryCatch };
