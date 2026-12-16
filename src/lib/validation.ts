import { z } from "zod";

export const enquiryItemSchema = z.object({
  id: z.string().min(1).max(100),
  name: z.string().min(1).max(200),
  category: z.enum(["fruits", "cattle-feeds"]),
  quantity: z.number().int().min(1).max(100000),
  unit: z.enum(["Kg", "Crates", "Bags"]),
});

export const enquiryPayloadSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your name or shop name")
    .max(120, "Name is too long"),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid mobile number")
    .max(20, "Mobile number is too long")
    .regex(/^[+\d\s\-()]+$/, "Please enter a valid phone number"),
  location: z
    .string()
    .trim()
    .min(2, "Please enter your city or delivery location")
    .max(200, "Location is too long"),
  notes: z.string().trim().max(1000, "Notes are too long").optional(),
  items: z
    .array(enquiryItemSchema)
    .min(1, "Please add at least one product to your cart")
    .max(50, "Too many items in one enquiry"),
  honeypot: z.string().max(0).optional(),
});

export type ValidatedEnquiryPayload = z.infer<typeof enquiryPayloadSchema>;
