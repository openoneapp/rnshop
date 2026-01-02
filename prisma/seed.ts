import { generateUnique14DigitNumber } from "@/lib/generateUnique14DigitNumber";
import { PrismaClient } from "@prisma/client";
import { Decimal } from "@prisma/client/runtime/library";
import { customers } from "./dummyData/customers";
import { categories } from "./dummyData/categoryProduct";
import { products } from "./dummyData/products";
import { supplierData } from "./dummyData/supplier";

const prisma = new PrismaClient();
function getRandomDate(start: Date, end: Date): Date {
  const time = new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
  return time;
}

// Helper to get a random amount
function getRandomAmount() {
  // Random amount between 100,000 KHR and 5,000,000 KHR
  // We don't need .toFixed(2) here, as Decimal constructor can handle the number string
  return (Math.random() * (5000000 - 100000) + 100000).toFixed(2);
}

const seedTransactions = async () => {
  const userAccount = await prisma.account.findFirst();
  if (!userAccount) {
    console.error(
      "FATAL: No account found to seed transactions. Please seed users/accounts first."
    );
    return;
  }
  const accountNumber = userAccount.accountNumber;
  const currency = userAccount.currency;

  const startDate = new Date("2024-01-01T00:00:00Z");
  const endDate = new Date("2025-10-07T23:59:59Z");
  const numberOfTransactions = 50; // Generate 50 transactions

  const categories = ["deposit", "withdrawal", "transfer"];

  for (let i = 0; i < numberOfTransactions; i++) {
    const amount = getRandomAmount();
    const transactionDate = getRandomDate(startDate, endDate);
    const category = categories[Math.floor(Math.random() * categories.length)];
    let description = `${
      category.charAt(0).toUpperCase() + category.slice(1)
    } transaction on ${transactionDate.toDateString()}`;

    // IMPORTANT: DebitAccountId and CreditAccountId are typically IDs of the Account model.
    // Ensure your `accountNumber` is the correct foreign key type (e.g., ID or unique field).
    // I'm using string for compatibility with your original code.
    let debitAccountId: string | null = null;
    let creditAccountId: string | null = null;
    const debitType = "debit";
    const creditType = "credit";

    // Customize details based on category
    switch (category) {
      case "deposit":
        // Deposit: Credit to the account (money added)
        debitAccountId = null; // No debit account for a simple deposit
        creditAccountId = accountNumber;
        description = `Cash Deposit into Account ${accountNumber}`;
        break;
      case "withdrawal":
        // Withdrawal: Debit from the account (money removed)
        debitAccountId = accountNumber;
        creditAccountId = null; // No credit account for a simple withdrawal
        description = `Cash Withdrawal from Account ${accountNumber}`;
        break;
      case "transfer":
        // Transfer (simulated): Debit and Credit to the same account.
        // In a real double-entry system, this would be to different accounts.
        debitAccountId = accountNumber;
        creditAccountId = accountNumber;
        description = `Internal Fund Transfer/Adjustment for Account ${accountNumber}`;
        break;
    }

    // Prisma Transaction creation
    try {
      await prisma.transaction.create({
        data: {
          // NOTE: Fields like debitAccountId/debitAmount/CreditAccountId might belong
          // to the Transaction model itself or only the TransactionDetail model.
          // Adjust based on your actual Prisma schema.
          debitAccountId: debitAccountId,
          // You had CreditAccountId capitalized, make sure this matches your schema (typically camelCase)
          CreditAccountId: creditAccountId,
          description: description,
          // Since amount is for both debit and credit details, we don't set it directly on Transaction
          // debitAmount is a field in your original code, setting it to the amount:
          debitAmount: new Decimal(amount).mul(-1),
          debitCurrency: currency,

          // 🌟 The CORRECTION: Use the correct relation field name (assuming 'details')
          transactions: {
            create: [
              // 1. CREDIT DETAIL (Money In or Contra Account)
              {
                amount: new Decimal(amount),
                currency: currency,
                exchangeRate: new Decimal(1),
                type: creditType,
                category: category,
                // Ensure accountId field exists on TransactionDetail and is correctly typed
                accountId: creditAccountId,
                description: `Credit: ${description}`,
                createdAt: transactionDate,
              },
              // 2. DEBIT DETAIL (Money Out or Contra Account)
              {
                amount: new Decimal(amount).mul(-1),
                currency: currency,
                exchangeRate: new Decimal(1),
                type: debitType,
                category: category,
                // Ensure accountId field exists on TransactionDetail and is correctly typed
                accountId: debitAccountId,
                description: `Debit: ${description}`,
                createdAt: transactionDate,
              },
            ],
          },
        },
      });
    } catch (error) {
      console.error(`Error seeding transaction #${i + 1}:`, error);
    }
  }
  console.log("✅ Transactions seeded successfully!");

  const totalBalance = await prisma.transactionDetail.groupBy({
    by: ["accountId"],
    _sum: {
      // Sum all transaction amounts
      amount: true,
    },
    where: {
      // Optionally filter for only credit (money in) transactions
      // to see total deposits per account. Omit 'where' to sum all movements.
      type: "credit",
    },
    orderBy: {
      // Order the results by the summed amount in descending order
      _sum: {
        amount: "desc",
      },
    },
  });

  totalBalance.map(async (accId) => {
    if (accId.accountId && accId._sum.amount !== null) {
      await prisma.account.update({
        where: {
          accountNumber: accId.accountId, // Use a unique field to target one record
        },
        data: {
          balance: new Decimal(accId._sum.amount), // The fields and new values to set
        },
      });
    }
  });
  console.log("✅ Update account balance successfully!");
};

async function main() {
  const user = await prisma.user.create({
    data: {
      email: "satrotana@gmail.com",
      name: "satrotana",
    },
  });
  console.log("✅ User seeded successfully!");

  await prisma.account.create({
    data: {
      accountNumber: await generateUnique14DigitNumber(),
      name: "Sat Rotana",
      balance: 0,
      currency: "KHR",
      userId: user.id,
    },
  });

  await prisma.account.create({
    data: {
      accountNumber: await generateUnique14DigitNumber(),
      name: "Sat Rotana",
      balance: 0,
      currency: "USD",
      userId: user.id,
    },
  });
  console.log("✅ Account seeded successfully!");

  await prisma.customer.createMany({
    data: customers,
  });
  console.log("✅ Customers seeded successfully!");

  await seedTransactions();

  for (const c of categories) {
    await prisma.category.create({
      data: c,
    })
  }
  console.log("✅ Category seeded successfully!");

  for (const p of products) {
    await prisma.product.create({
      data: p
    })
  }
  console.log("✅ Product seeded successfully!");

  for (const sp of supplierData) {
    await prisma.supplier.create({
      data: sp
    })
  }
  console.log("✅ Supplier seeded successfully!");}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
