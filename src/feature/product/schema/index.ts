import z from "zod";

// Add to your existing ProductFormSchema
export const ProductFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  unitCost: z.number().min(0, "Cost must be a positive number."),
  unitPrice: z.number().min(0, "Price must be a positive number."),
  // --- New Fields ---
  sku: z.string().optional(), // String or undefined
  description: z.string().optional(), // String or undefined
  currency: z.string(), // Required string
  isActive: z.boolean(), // Required boolean
  imageUrl: z.string().optional().or(z.literal("")),
  categoryId: z.string().optional(), // For the category relation
});

export type ProductFormValues = z.infer<typeof ProductFormSchema>;