export type Product = {
  id: string;
  name: string;
  unitCost: string;
  unitPrice: string;
  stockQuantity: number;
  imageUrl: string;
  sku: string;
  description?: string;
  currency: string;
  isActive: boolean;
  categoryId: string;
  createdAt: Date;
};

export type Category = {
  id: string;
  name: string;
};
