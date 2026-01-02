"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ProductFormSchema } from "../schema";

const prisma = new PrismaClient();

export async function createProduct(data: z.infer<typeof ProductFormSchema>) {
  const validatedData = ProductFormSchema.parse(data);
  try {
    await prisma.product.create({
      data: validatedData,
    });
    revalidatePath("/products");
    return { message: "Product created successfully" };
  } catch (e) {
    return { error: "Failed to create product" };
  }
}

export async function updateProduct(
  id: string,
  data: z.infer<typeof ProductFormSchema>
) {
  const validatedData = ProductFormSchema.parse(data);
  try {
    const updatedRaw = await prisma.product.update({
      where: { id },
      data: validatedData,
    });

    const priceValue = (updatedRaw as any).unitPrice;
    const priceString = priceValue ? String(priceValue) : "0";
    const costValue = (updatedRaw as any).unitCost;
    const costString = costValue ? String(costValue) : "0";

    const updatedProduct = {
      ...updatedRaw,
      unitCost: costString,
      unitPrice: priceString,
      stockQuantity: updatedRaw.stockQuantity ?? 0,
      imageUrl: updatedRaw.imageUrl || "/product_placeholder.jpg",
      sku: updatedRaw.sku ?? "",
      categoryId: updatedRaw.categoryId ?? "",
      description: updatedRaw.description ?? "",
      status:
        updatedRaw.stockQuantity && updatedRaw.stockQuantity > 10
          ? "In Stock"
          : updatedRaw.stockQuantity && updatedRaw.stockQuantity > 0
          ? "Low Stock"
          : "Out of Stock",
    };
    revalidatePath("/products");
    return { product: updatedProduct };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    }
    return { error: "Failed to update product" };
  }
}
