import { z } from "zod";
import { inquiryBudgets, inquiryServices } from "./inquiry-options";

const legacyServices = [
  "AI / ML",
  "Web Development",
  "Mobile App",
  "Chatbot",
] as const;

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[^\r\n]+$/),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(120).optional(),
  phone: z.string().trim().max(40).optional(),
  type: z.enum([...inquiryServices, ...legacyServices]),
  budget: z.enum(inquiryBudgets).optional(),
  message: z.string().trim().min(10).max(4000),
  website: z.string().max(0).optional(),
});
export type Inquiry = z.infer<typeof inquirySchema>;
