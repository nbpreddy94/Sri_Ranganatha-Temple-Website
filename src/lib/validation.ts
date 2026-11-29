import { z } from "zod";

const text = (max: number) => z.string().trim().max(max);
const phone = z
  .string()
  .trim()
  .max(30)
  .regex(/^[0-9+().\-\s]{7,30}$/, "Enter a valid phone number");

/** Honeypot: real users never fill this. Bots usually do. */
const honeypot = z.string().optional();

export const bookingSchema = z.object({
  name: text(100).min(2, "Please enter your name"),
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(200),
  phone,
  requestType: z.enum(["temple-seva", "vahana-puja", "home-priest", "hall-rental"]),
  sevaName: text(120).min(2, "Choose or enter a seva"),
  preferredDate: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a preferred date"),
  preferredTime: text(40).optional().default(""),
  address: text(300).optional().default(""),
  attendees: z.coerce.number().int().min(1).max(500).optional(),
  notes: text(1500).optional().default(""),
  website: honeypot,
});
export type BookingInput = z.infer<typeof bookingSchema>;

export const volunteerSchema = z.object({
  name: text(100).min(2),
  email: z.string().trim().toLowerCase().email().max(200),
  phone,
  interests: z.array(text(60)).max(12).default([]),
  availability: text(300).optional().default(""),
  notes: text(1000).optional().default(""),
  website: honeypot,
});

export const newsletterSchema = z.object({
  firstName: text(60).min(1, "Please enter your first name"),
  lastName: text(60).min(1, "Please enter your last name"),
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(200),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((v) => v === "" || /^[0-9+().\-\s]{7,30}$/.test(v), "Enter a valid phone number")
    .optional()
    .default(""),
  website: honeypot,
});

export const fundIds = ["general", "annadanam", "flowers", "capital"] as const;

export const donorSchema = z.object({
  amount: z.coerce.number().min(1, "Minimum donation is $1").max(100000),
  fund: z.enum(fundIds),
  name: text(100).min(2, "Name is required for your receipt"),
  email: z.string().trim().toLowerCase().email("Enter a valid email for your receipt").max(200),
  phone: text(30).optional().default(""),
  address: text(300).optional().default(""),
  anonymous: z.boolean().optional().default(false),
});
export type DonorInput = z.infer<typeof donorSchema>;

export const paypalCaptureSchema = donorSchema.omit({ amount: true, fund: true }).extend({
  orderId: z.string().min(5).max(64),
});
