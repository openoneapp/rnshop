"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const prisma = new PrismaClient();

const CustomerFormSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
  dateOfBirth: z.date().optional(),
  gender: z.string().optional(),
  companyName: z.string().optional(),
  website: z.string().optional(),
  notes: z.string().optional(),
  isActive: z.boolean().optional(),
});

export async function createCustomer(
  data: z.infer<typeof CustomerFormSchema>
) {
  const validatedData = CustomerFormSchema.parse(data);
  try {
    await prisma.customer.create({
      data: validatedData,
    });
    revalidatePath("/customers");
    return { message: "Customer created successfully" };
  } catch (e) {
    return { error: "Failed to create customer" };
  }
}

export async function updateCustomer(
  id: string,
  data: z.infer<typeof CustomerFormSchema>
) {
  const validatedData = CustomerFormSchema.parse(data);
  try {
    await prisma.customer.update({
      where: { id },
      data: validatedData,
    });
    revalidatePath("/customers");
    return { message: "Customer updated successfully" };
  } catch (e) {
    return { error: "Failed to update customer" };
  }
}
