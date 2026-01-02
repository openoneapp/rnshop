// src/app/purchase/new/page.tsx
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CalendarIcon, Loader2, Save } from 'lucide-react';
import { Product, PurchaseOrderForm, Supplier } from '@/feature/purchase/types/purchase';
import { POItemsTable } from '@/feature/purchase/components/POItemsTable';
import { POTotalSummary } from '@/feature/purchase/components/POTotalSummary';

// Initial form state
const initialFormState: PurchaseOrderForm = {
    supplierId: '',
    expectedDelivery: null,
    status: 'Pending',
    currency: 'KHR',
    items: [{ productId: '', quantity: 1, price: 0, discountPrice: 0 }],
};

export default function CreatePurchaseOrderPage({suppliers, products}: {suppliers: Supplier[], products: Product[]}) {
    const [formData, setFormData] = useState<PurchaseOrderForm>(initialFormState);
    const [isLoading, setIsLoading] = useState(false);

    // Handler for main PO fields (Supplier, Date)
    const handlePOChange = (field: keyof Omit<PurchaseOrderForm, 'items'>, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // --- Validation Check (Basic) ---
        if (!formData.supplierId || formData.items.some(i => !i.productId || i.quantity <= 0)) {
            alert('Please select a supplier and ensure all items have a product and quantity.');
            setIsLoading(false);
            return;
        }

        // 1. Calculate overall price/discount (from items)
        const totalItemsCost = formData.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
        const totalDiscount = formData.items.reduce((sum, item) => sum + item.discountPrice, 0);

        // 2. Prepare the payload for the backend
        const payload = {
            ...formData,
            // These fields mirror the main PurchaseOrder model
            price: totalItemsCost - totalDiscount, // price is the net cost you acquire for
            discountPrice: totalDiscount,
            orderDate: new Date().toISOString(),
            expectedDelivery: formData.expectedDelivery?.toISOString(),
        };

        console.log('Submitting Purchase Order:', payload);
        
        try {
            // --- Simulate API Call (Replace with actual fetch) ---
            await new Promise(resolve => setTimeout(resolve, 1500)); 
            
            console.log("Purchase Order Created Successfully!");
            // In a real app: router.push('/purchase/orders')
            setFormData(initialFormState); // Reset form
            alert('Purchase Order created successfully!');

        } catch (error) {
            console.error('Submission Error:', error);
            alert('Failed to create Purchase Order.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-2">
                Create New Purchase Order
            </h1>

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* --- PO HEADER / METADATA --- */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 border rounded-lg bg-white shadow-sm">
                    {/* Supplier Selection */}
                    <div className="space-y-2">
                        <Label htmlFor="supplier">Supplier <span className="text-red-500">*</span></Label>
                        <Select
                            value={formData.supplierId}
                            onValueChange={(v) => handlePOChange('supplierId', v)}
                            disabled={isLoading}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select Supplier" />
                            </SelectTrigger>
                            <SelectContent>
                                {suppliers.map((s: Supplier) => (
                                    <SelectItem key={s.id} value={s.id}>
                                        {s.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Expected Delivery Date */}
                    <div className="space-y-2">
                        <Label htmlFor="delivery">Expected Delivery</Label>
                        <div className="flex items-center space-x-2 border rounded-md p-2 bg-gray-50/50">
                            <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                            {/* Simplified Date Input for demonstration. Replace with Shadcn DatePicker. */}
                            <Input 
                                type="date"
                                onChange={(e) => handlePOChange('expectedDelivery', e.target.value ? new Date(e.target.value) : null)}
                                className="border-none shadow-none focus-visible:ring-0 p-0 h-auto bg-transparent"
                                disabled={isLoading}
                            />
                        </div>
                    </div>
                    
                    {/* Currency Display */}
                    <div className="space-y-2">
                        <Label htmlFor="currency">Currency</Label>
                        <Input id="currency" value={formData.currency} disabled className="bg-gray-100" />
                    </div>
                </div>

                {/* --- PO LINE ITEMS --- */}
                <POItemsTable
                    items={formData.items}
                    setItems={(setter) => setFormData(prev => ({ ...prev, items: typeof setter === 'function' ? setter(prev.items) : setter }))}
                    products={products} // MOCK_PRODUCTS should be replaced by a fetched list
                    currency={formData.currency}
                />

                <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="md:col-span-2"></div>
                    {/* --- TOTAL SUMMARY --- */}
                    <POTotalSummary
                        items={formData.items} 
                        currency={formData.currency} 
                    />
                </div>

                {/* --- SUBMIT BUTTON --- */}
                <div className="flex justify-end pt-4">
                    <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full md:w-auto"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        ) : (
                            <Save className="mr-2 h-5 w-5" />
                        )}
                        {isLoading ? 'Processing Order...' : 'Create Purchase Order'}
                    </Button>
                </div>
            </form>
        </div>
    );
}