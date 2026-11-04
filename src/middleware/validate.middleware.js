import ApiError from "../utils/apiError";

// source: "body" | "params" | "query"
const validateRequest = (schema, source = "body") => {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      const error = Object.values(result.error.flatten().fieldErrors)
        .flat()
        .join(", ");
      throw new ApiError(400, error);
      // return res.status(400).json({ message: error });
    }

    req.validated = { ...req.validated, [source]: result.data };
    if (source === "body") req.body = result.data;
    next();
  };
};

export { validateRequest };
