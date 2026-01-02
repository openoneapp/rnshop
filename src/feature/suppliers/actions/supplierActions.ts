"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { SupplierFormSchema } from "../schema";

const prisma = new PrismaClient();

export async function createSupplier(
  data: z.infer<typeof SupplierFormSchema>
) {
  const validatedData = SupplierFormSchema.parse(data);
  try {
    await prisma.supplier.create({
      data: validatedData,
    });
    revalidatePath("/suppliers");
    return { message: "Supplier created successfully" };
  } catch (e) {
    return { error: "Failed to create supplier" };
  }
}

export async function updateSupplier(
  id: string,
  data: z.infer<typeof SupplierFormSchema>
) {
  const validatedData = SupplierFormSchema.parse(data);
  try {
    await prisma.supplier.update({
      where: { id },
      data: validatedData,
    });
    revalidatePath("/suppliers");
    return { message: "Supplier updated successfully" };
  } catch (e) {
    return { error: "Failed to update Supplier" };
  }
}
