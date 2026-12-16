import { z } from "zod";

export interface ContactValidationMessages {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export function createContactSchema(messages: ContactValidationMessages) {
  return z.object({
    name: z.string().trim().min(2, messages.name),
    email: z.string().trim().email(messages.email),
    company: z.string().trim(),
    projectType: z.string().min(1, messages.projectType),
    message: z.string().trim().min(20, messages.message),
  });
}

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;
