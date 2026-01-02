import { ProductClient } from "@/feature/product/components/products-client";
import { prisma } from "@/lib/prisma";
import { Suspense } from "react";

export default async function Home() {
  // Use Promise.all for parallel fetching
  const [prodCategories, products] = await Promise.all([
    prisma.category.findMany({
      select: { id: true, name: true },
    }),
    prisma.product
      .findMany({
        select: {
          id: true,
          name: true,
          description: true,
          unitCost: true,
          unitPrice: true,
          stockQuantity: true,
          imageUrl: true,
          createdAt: true,
          sku: true,
          currency: true,
          isActive: true,
          categoryId: true,
        },
        orderBy: { createdAt: "desc" }, // Add ordering
      })
      .then((products) =>
        products.map((product) => {
          const unitCostValue = product.unitCost;
          const unitCostString = unitCostValue
            ? new Number(unitCostValue).toString()
            : "0";

          const unitPriceValue = product.unitPrice;
          const unitPriceString = unitPriceValue
            ? new Number(unitPriceValue).toString()
            : "0";
          return {
            ...product,
            unitCost: unitCostString,
            unitPrice: unitPriceString,
            stockQuantity: product.stockQuantity ?? 0,
            imageUrl: product.imageUrl || "/product_placeholder.jpg",
            sku: product.sku ? product.sku : "",
            categoryId: product.categoryId ?? "",
            description: product.description ?? "",
            status:
              product.stockQuantity && product.stockQuantity > 10
                ? "In Stock"
                : product.stockQuantity && product.stockQuantity > 0
                ? "Low Stock"
                : "Out of Stock",
          };
        })
      ),
  ]);

  return (
    <main className="container mx-auto p-4 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Products Management
          </h1>
          <p className="text-muted-foreground">
            Here's a list of all your products.
          </p>
        </div>
      </div>

      <Suspense fallback={<ProductsLoading />}>
        <ProductClient products={products} prodCategories={prodCategories} />
      </Suspense>
    </main>
  );
}

function ProductsLoading() {
  return (
    <div className="space-y-4">
      <div className="h-8 bg-gray-200 rounded w-1/4 animate-pulse"></div>
      <div className="h-64 bg-gray-200 rounded animate-pulse"></div>
    </div>
  );
}
