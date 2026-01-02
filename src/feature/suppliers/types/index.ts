// Define the type based on your Prisma model
export type Supplier = {
  id: string;
  name: string;
  contactEmail?: string;
  phoneNumber?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
};