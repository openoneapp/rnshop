// src/components/purchase/PurchaseItemRow.tsx
import { TableCell, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2 } from "lucide-react";
import { Product, PurchaseItemForm } from "../types/purchase";

interface PurchaseItemRowProps {
    item: PurchaseItemForm;
    index: number;
    products: Product[];
    currency: string;
    onChange: (index: number, field: keyof PurchaseItemForm, value: any) => void;
    onRemove: (index: number) => void;
}

const formatCurrency = (amount: number, currency: string) => 
    `${amount.toFixed(2)} ${currency}`;

export function PurchaseItemRow({ item, index, products, currency, onChange, onRemove }: PurchaseItemRowProps) {
    const totalCost = (item.quantity * item.price) - item.discountPrice;

    return (
        <TableRow>
            <TableCell className="min-w-[200px] p-2">
                <Select
                    value={item.productId}
                    onValueChange={(v) => onChange(index, 'productId', v)}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select Product" />
                    </SelectTrigger>
                    <SelectContent>
                        {products.map(p => (
                            <SelectItem key={p.id} value={p.id}>
                                {p.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </TableCell>

            <TableCell className="w-[100px] p-2">
                <Input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => onChange(index, 'quantity', parseInt(e.target.value) || 0)}
                    className="text-right"
                />
            </TableCell>

            <TableCell className="w-[150px] p-2">
                <Input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.price}
                    onChange={(e) => onChange(index, 'price', parseFloat(e.target.value) || 0)}
                    className="text-right"
                />
            </TableCell>

            <TableCell className="w-[150px] p-2">
                <Input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.discountPrice}
                    onChange={(e) => onChange(index, 'discountPrice', parseFloat(e.target.value) || 0)}
                    className="text-right"
                />
            </TableCell>

            <TableCell className="text-right font-medium pr-4">
                {formatCurrency(totalCost, currency)}
            </TableCell>
            
            <TableCell className="w-[50px] p-2 text-center">
                <Button variant="ghost" size="icon" onClick={() => onRemove(index)} title="Remove Item">
                    <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
            </TableCell>
        </TableRow>
    );
}