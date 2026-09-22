const validateRequest = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const error = Object.values(result.error.flatten().fieldErrors)
        .flat()
        .join(", ");
      return res.status(400).json({ message: error });
    }

    next();
  };
};

export { validateRequest };
