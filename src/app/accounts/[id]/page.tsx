// app/account/[id]/page.tsx
import { Button } from "@/components/ui/button";
import { AccountSummaryCard } from "@/feature/account/components/AccountSummaryCard";
import { TransactionsHistoryTable } from "@/feature/account/components/transHisTable";
import { TransactionCategory, TransactionType } from "@/feature/account/types";
import { prisma } from "@/lib/prisma";
import { FaDownload, FaExchangeAlt, FaHistory } from "react-icons/fa";
// ... import BalanceDisplay and AccountSummaryCard

export default async function AccountDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const data = await prisma.account.findUnique({ where: { id: id } });
  const account = {
    id: data?.id || "000000000000",
    name: data?.name || "Unknown Account",
    accountNumber: data?.accountNumber || "000000000000",
    balance:
      typeof data?.balance === "object" &&
      data?.balance !== null &&
      "toNumber" in data.balance
        ? data.balance.toNumber()
        : data?.balance || 0,
    currency: data?.currency || "USD",
  };

  const tranResp = await prisma.transactionDetail.findMany({
    where: { accountId: account.accountNumber },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      createdAt: true,
      description: true,
      amount: true,
      type: true,
      category: true,
    },
    take: 5,
  });

  // Transform transactions to match the expected format
  const transactions = tranResp.map((tran) => ({
    id: tran.id,
    date: tran.createdAt,
    description: tran.description,
    amount: typeof tran.amount === "object" &&
      tran.amount !== null &&
      "toNumber" in tran.amount
      ? tran.amount.toNumber()
      : tran.amount,
    type: tran.type.toLowerCase() === "credit" ? "credit" : "debit" as TransactionType,
    category: tran.category as TransactionCategory
  }));

  if (!account) {
    return <div className="p-8">Account not found.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <header className="mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
          Account Overview
        </h1>
      </header>

      {/* Account Card Section */}
      <section className="mb-10">
        <AccountSummaryCard account={account} />
      </section>

      {/* Quick Actions Section */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300">
          Quick Actions
        </h2>
        <div className="flex space-x-4">
          <Button variant="secondary" className="flex-1 h-20 text-md">
            <FaExchangeAlt className="h-5 w-5 mb-1" />
            <span className="mt-2">Transfer Money</span>
          </Button>
          <Button variant="secondary" className="flex-1 h-20 text-md">
            <FaHistory className="h-5 w-5 mb-1" />
            <span className="mt-2">View History</span>
          </Button>
          <Button variant="secondary" className="flex-1 h-20 text-md">
            <FaDownload className="h-5 w-5 mb-1" />
            <span className="mt-2">Download Statement</span>
          </Button>
        </div>
      </section>

      {/* Recent Transactions (Placeholder - would use shadcn/ui Table) */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300">
          Recent Transactions
        </h2>
        <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
          <TransactionsHistoryTable transactions={transactions} accCurrency={account.currency} />
        </div>
      </section>
    </div>
  );
}
