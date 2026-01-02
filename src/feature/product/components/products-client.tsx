"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductFormDialog } from "@/feature/product/components/product-form";
import { ProductsTable } from "./products-table";
import { Category, Product } from "../types";

interface ProductClientProps {
  products: Product[];
  prodCategories: Category[]
}

export function ProductClient({ products, prodCategories }: ProductClientProps) {
  if (!products && !prodCategories) {
    return <div>No products available.</div>;
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">
          Total ({products.length})
        </CardTitle>
        <ProductFormDialog category={prodCategories} />
      </CardHeader>
      <CardContent>
        <ProductsTable data={products} category={prodCategories} />
      </CardContent>
    </Card>
  );
}
