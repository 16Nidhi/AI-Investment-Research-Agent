import { z } from "zod";

const companyNameSchema = z
  .preprocess((value) => (typeof value === "string" ? value.trim() : value), z.string().min(1).max(100));

export function validateCompanyName(companyName: unknown): string {
  return companyNameSchema.parse(companyName);
}

export type CompanyName = z.infer<typeof companyNameSchema>;