// src/types/purchase.ts

export interface Product {
    id: string;
    name: string;
    unitPrice: number; // For demonstration
}

export interface Supplier {
    id: string;
    name: string;
}

export interface PurchaseItemForm {
    // Note: productId, quantity, cost, discountPrice map directly to PurchaseItem model
    productId: string;
    quantity: number;
    price: number; 
    discountPrice: number;
}

export interface PurchaseOrderForm {
    // Note: supplierId, expectedDelivery, status, currency map directly to PurchaseOrder model
    supplierId: string;
    expectedDelivery: Date | null;
    status: 'Pending';
    currency: 'KHR';
    items: PurchaseItemForm[];
}

// --- Mock Data (Replace with API calls) ---

export const MOCK_SUPPLIERS: Supplier[] = [
    { id: 'sup_a', name: 'Global Components Inc.' },
    { id: 'sup_b', name: 'Local Hardware Co.' },
];

export const MOCK_PRODUCTS: Product[] = [
    { id: 'prod_1', name: '256GB SSD', unitPrice: 45.00 },
    { id: 'prod_2', name: '16GB DDR4 RAM', unitPrice: 35.50 },
    { id: 'prod_3', name: 'Wireless Mouse', unitPrice: 5.25 },
];