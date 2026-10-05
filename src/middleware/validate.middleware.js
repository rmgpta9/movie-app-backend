import ApiError from "../utils/apiError";

const validateRequest = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const error = Object.values(result.error.flatten().fieldErrors)
        .flat()
        .join(", ");
      throw new ApiError(400, error);
      // return res.status(400).json({ message: error });
    }

    req.body = result.data;
    next();
  };
};

export { validateRequest };
