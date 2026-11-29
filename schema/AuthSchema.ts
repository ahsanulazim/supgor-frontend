import * as z from "zod"

export const loginSchema = z.object({
  email: z.email("Email is invalid").nonempty("Email is Required"),
  password: z.string().nonempty("Password is Required"),
})
export const registerSchema = z.object({
  fullName: z
    .string()
    .nonempty("Fullname is Required")
    .min(3, "Name must be at least 3 characters"),
  email: z.email("Email is required").nonempty("Email is Required"),
  password: z
    .string()
    .nonempty("Password is Required")
    .min(6, "Must be at least 6 Characters long"),
})
