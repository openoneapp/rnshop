import { SupplierClient } from "@/feature/suppliers/components/supplier-client";
import { Supplier } from "@/feature/suppliers/types";
import { prisma } from "@/lib/prisma";
import { Suspense } from "react";

export default async function SupplierPage() {
  const supplier: Supplier[] = await prisma.supplier.findMany().then((suppliers) =>
    suppliers.map((supplier) => ({
      id: supplier.id,
      name: supplier.name,
      contactEmail: supplier.contactEmail || undefined,
      phoneNumber: supplier.phoneNumber || undefined,
      createdAt: supplier.createdAt,
      updatedAt: supplier.updatedAt,
    }))
  );
  
  return (
    <main className="container mx-auto p-4 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Supplier Management
          </h1>
          <p className="text-muted-foreground">
            Here's a list of all your supplier.
          </p>
        </div>
      </div>

      <Suspense fallback={<p>Loading supplier...</p>}>
        <SupplierClient suppliers={supplier} />
      </Suspense>
    </main>
  );
}
