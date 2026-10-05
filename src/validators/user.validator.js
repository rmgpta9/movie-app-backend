import z from "zod";
import { requiredFieldHelper } from "../utils/requiredFieldHelper";

const addUserSchema = z.object({
  userName: z
    .string(requiredFieldHelper("User name", "string"))
    .trim()
    .min(3, "User Name must be at least 3 characters.")
    .max(30, "User Name must not exceed 30 characters.")
    .regex(
      /^[a-zA-Z0-9_ ]+$/,
      "User Name can only contain letters, numbers, spaces and underscores.",
    ),
  email: z
    .string(requiredFieldHelper("Email", "string"))
    .trim()
    .email("Please enter a valid email address.")
    .toLowerCase(),
  password: z
    .string(requiredFieldHelper("Password", "string"))
    .min(8, "Password must be at least 8 characters.")
    .max(20, "Password must not exceed 20 characters.")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
    .regex(/[0-9]/, "Password must contain at least one number.")
    .regex(
      /[^A-Za-z0-9]/,
      "Password must contain at least one special character.",
    ),
});

const userLoginSchema = z.object({
  email: z
    .string(requiredFieldHelper("Email", "string"))
    .trim()
    .email("Please enter a valid email address.")
    .toLowerCase(),
  password: z
    .string(requiredFieldHelper("Password", "string"))
    .min(1, "Password is required."),
});

export { addUserSchema, userLoginSchema };
