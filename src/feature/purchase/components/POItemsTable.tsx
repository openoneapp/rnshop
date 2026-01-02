// src/components/purchase/POItemsTable.tsx
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { PurchaseItemRow } from "./PurchaseItemRow";
import { Product, PurchaseItemForm } from "../types/purchase";

interface POItemsTableProps {
    items: PurchaseItemForm[];
    setItems: React.Dispatch<React.SetStateAction<PurchaseItemForm[]>>;
    products: Product[];
    currency: string;
}

export function POItemsTable({ items, setItems, products, currency }: POItemsTableProps) {

    const handleAddItem = () => {
        setItems(prev => [...prev, { productId: '', quantity: 1, price: 0, discountPrice: 0 }]);
    };

    const handleRemoveItem = (index: number) => {
        setItems(prev => prev.filter((_, i) => i !== index));
    };

    const handleItemChange = (index: number, field: keyof PurchaseItemForm, value: any) => {
        setItems(prev => prev.map((item, i) => (
            i === index ? { ...item, [field]: value } : item
        )));
    };

    return (
        <div className="p-4 border rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold mb-4 text-gray-700">Order Line Items</h3>
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Product</TableHead>
                            <TableHead className="w-[100px]">Quantity</TableHead>
                            <TableHead className="w-[150px] text-right">Unit Cost</TableHead>
                            <TableHead className="w-[150px] text-right">Discount</TableHead>
                            <TableHead className="w-[150px] text-right pr-4">Total Cost</TableHead>
                            <TableHead className="w-[50px] text-center">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {items.length === 0 && (
                            <TableRow><td colSpan={6} className="text-center py-8 text-gray-500">Add the first product to your purchase order.</td></TableRow>
                        )}
                        {items.map((item, index) => (
                            <PurchaseItemRow
                                key={index}
                                item={item}
                                index={index}
                                products={products}
                                currency={currency}
                                onChange={handleItemChange}
                                onRemove={handleRemoveItem}
                            />
                        ))}
                    </TableBody>
                </Table>
            </div>
            
            <Button 
                variant="outline" 
                onClick={handleAddItem} 
                className="mt-4 w-full md:w-auto"
            >
                <PlusCircle className="mr-2 h-4 w-4" /> Add New Item
            </Button>
        </div>
    );
}