import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().min(2, "Please enter your name").max(120),
  companyName: z.string().max(160).optional().or(z.literal("")),
  email: z.string().email("Please enter a valid email").max(160),
  phone: z.string().max(40).optional().or(z.literal("")),
  productName: z.string().max(200).optional().or(z.literal("")),
  casNumber: z.string().max(60).optional().or(z.literal("")),
  quantity: z.string().max(120).optional().or(z.literal("")),
  specification: z.string().max(2000).optional().or(z.literal("")),
  application: z.string().max(500).optional().or(z.literal("")),
  destinationCountry: z.string().max(120).optional().or(z.literal("")),
  message: z.string().max(4000).optional().or(z.literal("")),
  // Honeypot — must be empty.
  website: z.string().max(0).optional().or(z.literal("")),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password too short"),
});

export const categorySchema = z.object({
  name: z.string().min(2).max(120),
  slug: z
    .string()
    .min(2)
    .max(140)
    .regex(/^[a-z0-9-]+$/, "Slug may contain lowercase letters, numbers and hyphens only"),
  shortDescription: z.string().max(400).optional().or(z.literal("")),
  description: z.string().max(4000).optional().or(z.literal("")),
  imageUrl: z.string().url().optional().or(z.literal("")),
  metaTitle: z.string().max(200).optional().or(z.literal("")),
  metaDescription: z.string().max(400).optional().or(z.literal("")),
  displayOrder: z.coerce.number().int().min(0).default(0),
  isActive: z.coerce.boolean().default(true),
});

export type CategoryInput = z.infer<typeof categorySchema>;

export const productSchema = z.object({
  categoryId: z.string().min(1, "Category is required"),
  name: z.string().min(2).max(200),
  slug: z
    .string()
    .min(2)
    .max(220)
    .regex(/^[a-z0-9-]+$/, "Slug may contain lowercase letters, numbers and hyphens only"),
  shortDescription: z.string().max(600).optional().or(z.literal("")),
  description: z.string().max(8000).optional().or(z.literal("")),
  imageUrl: z.string().url().optional().or(z.literal("")),
  gallery: z.array(z.string().url()).optional().default([]),
  casNumber: z.string().max(60).optional().or(z.literal("")),
  chemicalFormula: z.string().max(120).optional().or(z.literal("")),
  grade: z.string().max(160).optional().or(z.literal("")),
  application: z.string().max(600).optional().or(z.literal("")),
  industries: z.string().max(400).optional().or(z.literal("")),
  packaging: z.string().max(400).optional().or(z.literal("")),
  moq: z.string().max(160).optional().or(z.literal("")),
  availability: z.string().max(160).optional().or(z.literal("")),
  origin: z.string().max(160).optional().or(z.literal("")),
  specification: z.string().max(2000).optional().or(z.literal("")),
  brochureUrl: z.string().url().optional().or(z.literal("")),
  documents: z.array(z.string()).optional().default([]),
  featured: z.coerce.boolean().default(false),
  isActive: z.coerce.boolean().default(true),
  displayOrder: z.coerce.number().int().min(0).default(0),
  metaTitle: z.string().max(200).optional().or(z.literal("")),
  metaDescription: z.string().max(400).optional().or(z.literal("")),
});

export type ProductInput = z.infer<typeof productSchema>;

export const inquiryStatusSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "IN_PROGRESS", "QUOTED", "CLOSED"]),
});
