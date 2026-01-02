import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
// import { getPurchaseOrders } from '@/lib/data'; // Example function to fetch data

export default async function PurchaseOrdersPage() {
  // const purchaseOrders = await getPurchaseOrders(); // Fetch data

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Purchase Orders</h1>
        <Button asChild>
          <Link href="/purchase-orders/new">
            <Plus className="w-4 h-4 mr-2" />
            New PO
          </Link>
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Supplier</TableHead>
              <TableHead>Order Date</TableHead>
              <TableHead className="hidden md:table-cell">Delivery</TableHead>
              <TableHead className="text-right">Total Price</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Map over purchaseOrders data here */}
            <TableRow>
              <TableCell className="font-medium">#PO-001</TableCell>
              <TableCell>ABC Suppliers Co.</TableCell>
              <TableCell>2025-10-15</TableCell>
              <TableCell className="hidden md:table-cell">2025-10-25</TableCell>
              <TableCell className="text-right">1,250.00 USD</TableCell>
              <TableCell>{/* <StatusBadge status='Pending' /> */}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
}