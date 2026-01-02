"use client";

import { Suspense } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Supplier } from "../types";
import { SupplierTable } from "./supplier-table";
import { SupplierFormDialog } from "./supplier-form";

interface SupplierClientProps {
  suppliers: Supplier[];
}

export function SupplierClient({ suppliers }: SupplierClientProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">
          Total ({suppliers.length})
        </CardTitle>
        <SupplierFormDialog />
      </CardHeader>
      <CardContent>
        <Suspense fallback={<div>Loading suppliers...</div>}>
          <SupplierTable data={suppliers} />
        </Suspense>
      </CardContent>
    </Card>
  );
}
