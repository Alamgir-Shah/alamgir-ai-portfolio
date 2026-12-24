import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Please enter your name" })
    .max(100, { message: "Name must be 100 characters or fewer" }),
  email: z
    .string()
    .trim()
    .max(255, { message: "Email must be 255 characters or fewer" })
    .pipe(z.email({ message: "Please enter a valid email address" })),
  message: z
    .string()
    .trim()
    .min(1, { message: "Please write a message" })
    .max(2000, { message: "Message must be 2000 characters or fewer" }),
});

export type ContactInput = z.infer<typeof contactSchema>;
