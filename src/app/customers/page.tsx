import { CustomerClient } from "@/feature/customer/components/customer-client";
import { prisma } from "@/lib/prisma";

export default async function CustomersPage() {
  const customers = await prisma.customer.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      address: true,
      city: true,
      state: true,
      country: true,
      postalCode: true,
      dateOfBirth: true,
      gender: true,
      companyName: true,
      website: true,
      notes: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return (
    <main className="container mx-auto p-4 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Customer Management
          </h1>
          <p className="text-muted-foreground">
            Here's a list of all your customers.
          </p>
        </div>
      </div>
      <CustomerClient customers={customers} />
    </main>
  );
}
