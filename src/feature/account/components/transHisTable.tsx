// app/accounts/[accountId]/transactions-table.tsx
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  Banknote,
  Repeat,
  ShoppingBag,
  CircleDollarSign,
  DollarSign,
} from "lucide-react";
import { TransactionCategory, TransactionType } from "../types";

interface Transaction {
  id: string;
  date: Date;
  description: string | null;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
}

interface TransactionsHistoryTableProps {
  accCurrency: string;
  transactions: Transaction[];
}

// --- Helper Functions for Dynamic Styling and Icons ---

// 1. Get the icon based on the transaction category
function getCategoryIcon(category: TransactionCategory) {
  switch (category) {
    case "deposit":
      return Banknote;
    case "withdrawal":
      return ShoppingBag; // or Wallet, or Cash
    case "transfer":
      return Repeat;
    case "fee":
      return CircleDollarSign;
    default:
      return DollarSign;
  }
}

// 2. Get the color/style for the transaction type (credit/debit)
function getTransactionTypeStyle(type: TransactionType) {
  return type === "credit"
    ? "text-green-600 dark:text-green-400 font-semibold"
    : "text-red-600 dark:text-red-400";
}

// 3. Get the icon for the transaction type (credit/debit)
function getTransactionTypeIcon(type: TransactionType) {
  const Icon = type === "credit" ? ArrowDownCircle : ArrowUpCircle;
  const colorClass = type === "credit" ? "text-green-500" : "text-red-500";

  return <Icon className={`h-4 w-4 ${colorClass}`} />;
}

// 4. Format the amount for display
function formatAmount(amount: number, accCurrency: string) {
  const sign = amount >= 0 ? "+" : "-";
  // Use Math.abs for consistent formatting regardless of sign
  const absoluteAmount = Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${sign}${accCurrency} ${absoluteAmount}`;
}

// --- Transactions Table Component ---

export function TransactionsHistoryTable({
  accCurrency,
  transactions,
}: TransactionsHistoryTableProps) {
  return (
    <div className="rounded-md border overflow-x-auto w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px] hidden sm:table-cell">
              Type
            </TableHead>
            <TableHead className="w-[120px]">Date</TableHead>
            <TableHead>Description</TableHead>
            <TableHead className="hidden md:table-cell">Category</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((transaction) => {
            const TypeIcon = getCategoryIcon(transaction.category);
            const amountStyle = getTransactionTypeStyle(transaction.type);

            return (
              <TableRow
                key={transaction.id}
                className="cursor-pointer hover:bg-muted/50 transition-colors"
              >
                {/* Type Icon (Mobile Hidden) */}
                <TableCell className="hidden sm:table-cell">
                  <div className="flex items-center space-x-2">
                    {getTransactionTypeIcon(transaction.type)}
                  </div>
                </TableCell>

                {/* Date */}
                <TableCell className="font-mono text-xs">
                  {transaction.date.toLocaleDateString("en-US", {
                    year: "numeric", // 2025
                    month: "2-digit", // 10
                    day: "2-digit", // 08
                    hour: "2-digit", // 04 (or 16 for 24-hour)
                    minute: "2-digit", // 22
                    second: "2-digit", // 43
                    hour12: true, // Use 12-hour clock with AM/PM
                  })}
                </TableCell>

                {/* Description and Category Icon (Mobile) */}
                <TableCell className="font-medium">
                  <div className="flex items-center">
                    <TypeIcon className="h-4 w-4 mr-2 text-muted-foreground md:hidden" />
                    <span className="truncate max-w-[150px] sm:max-w-none">
                      {transaction.description}
                    </span>
                  </div>
                </TableCell>

                {/* Category Badge (Desktop/Tablet) */}
                <TableCell className="hidden md:table-cell">
                  <Badge variant="secondary" className="capitalize">
                    {transaction.category}
                  </Badge>
                </TableCell>

                {/* Amount */}
                <TableCell
                  className={`text-right ${amountStyle} font-mono text-sm`}
                >
                  {formatAmount(transaction.amount, accCurrency)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
