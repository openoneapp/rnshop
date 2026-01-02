"use client";

import { Suspense } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Customer } from "@/feature/customer/types";
import { CustomerFormDialog } from "@/feature/customer/components/customer-form";
import { CustomerTable } from "@/feature/customer/components/customer-table";

interface CustomerClientProps {
  customers: Customer[];
}

export function CustomerClient({ customers }: CustomerClientProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">
          Total ({customers.length})
        </CardTitle>
        <CustomerFormDialog />
      </CardHeader>
      <CardContent>
        <Suspense fallback={<div>Loading customers...</div>}>
          <CustomerTable data={customers} />
        </Suspense>
      </CardContent>
    </Card>
  );
}
