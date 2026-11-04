import z from "zod";
import { databaseIdSchema } from "../utils/databaseIdSchema";

const idParamSchema = z.object({
  id: databaseIdSchema,
});

export { idParamSchema };
