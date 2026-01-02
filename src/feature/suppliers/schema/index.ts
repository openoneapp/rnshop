import z from "zod";

// Add to your existing ProductFormSchema
export const SupplierFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  contactEmail: z.string().optional(),
  phoneNumber: z.string().optional(),
  address: z.string().optional()
});

export type SupplierFormValues = z.infer<typeof SupplierFormSchema>;