import CreatePurchaseOrderPage from "@/feature/purchase/components/CreatePurchaseOrder";
import { Product, Supplier } from "@/feature/purchase/types/purchase";
import { prisma } from "@/lib/prisma";
import { Suspense } from "react";

export default async function CreatePurchaseOrders() {
  const supplier: Supplier[] = await prisma.supplier
    .findMany()
    .then((data) => data.map((s) => ({ id: s.id, name: s.name })));
  const products: Product[] = await prisma.product
    .findMany()
    .then((data) =>
      data.map((p) => ({
        id: p.id,
        name: p.name,
        unitPrice: Number(p.unitPrice),
      }))
    );

  if (!supplier || supplier.length === 0) {
    return <div>No suppliers found. Please add a supplier first.</div>;
  }

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <CreatePurchaseOrderPage suppliers={supplier} products={products} />
      </Suspense>
    </div>
  );
}
