import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(80, "Name is too long"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email")
    .max(120, "Email is too long"),
  message: z
    .string()
    .trim()
    .min(10, "Please add at least 10 characters")
    .max(2000, "Message is too long"),
  website: z.string().max(0, "Invalid submission").optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
