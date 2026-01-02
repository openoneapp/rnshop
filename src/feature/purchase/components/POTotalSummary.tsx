// src/components/purchase/POTotalSummary.tsx
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PurchaseItemForm } from "../types/purchase";

interface POTotalSummaryProps {
    items: PurchaseItemForm[];
    currency: string;
}

const formatCurrency = (amount: number, currency: string) => 
    `${amount.toFixed(2)} ${currency}`;

export function POTotalSummary({ items, currency }: POTotalSummaryProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  const totalDiscount = items.reduce((sum, item) => sum + item.discountPrice, 0);
  const finalTotal = subtotal - totalDiscount;

  return (
    <Card className="md:max-w-sm w-full mx-auto md:ml-auto mt-6 shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-base">
        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-600">Items Subtotal:</span>
          <span className="font-medium">{formatCurrency(subtotal, currency)}</span>
        </div>
        <div className="flex justify-between text-red-600">
          <span className="text-gray-600">Total Discount:</span>
          <span className="font-semibold">({formatCurrency(totalDiscount, currency)})</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-4 bg-gray-50">
        <span className="text-xl font-bold">Grand Total:</span>
        <span className="text-2xl font-extrabold text-primary">
            {formatCurrency(finalTotal, currency)}
        </span>
      </CardFooter>
    </Card>
  );
}