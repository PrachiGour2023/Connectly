import z from "zod"

export const loginSchema = z.object({
    username: z
        .string()
        .min(3, "Username must be at least 6 characters")
        .max(20, "Username must be at most 20 characters")
        .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[A-Z]/, "Must contain at least one uppercase letter")
        .regex(/[a-z]/, "Must contain at least one lowercase letter")
        .regex(/[0-9]/, "Must contain at least one number")
        .regex(/[^A-Za-z0-9]/, "Must contain at least one special character")
})

export const signupSchema = z.object({
    username: z
        .string()
        .min(3, "Username must be at least 6 characters")
        .max(20, "Username must be at most 20 characters")
        .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
    email: z.email("Enter a valid email"),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[A-Z]/, "Must contain at least one uppercase letter")
        .regex(/[a-z]/, "Must contain at least one lowercase letter")
        .regex(/[0-9]/, "Must contain at least one number")
        .regex(/[^A-Za-z0-9]/, "Must contain at least one special character")
})

export const emailVarifySchema = z.object({
    email: z.email("Enter a valid email")
})

export const resetPasswordSchema = z.object({
    password: z
        .string()
        .min(8, "at least 8 characters")
        .regex(/[A-Z]/, "Includes at least one uppercase letter")
        .regex(/[a-z]/, "Includes at least one lowercase letter")
        .regex(/[0-9]/, "Includes at least one number")
        .regex(/[^A-Za-z0-9]/, "Includes at least one special character")
})