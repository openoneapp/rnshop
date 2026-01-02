"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HiOutlineEye, HiOutlineEyeOff } from "react-icons/hi";
import { FaMoneyBillWave } from "react-icons/fa";
import { FiCreditCard } from "react-icons/fi";
import Link from "next/link";

// Define a simple type matching the data you'd fetch from Prisma
interface Account {
  id: string;
  name: string;
  accountNumber: string;
  balance: number;
  currency: string;
}

export function AccountSummaryCard({ account }: { account: Account }) {
  const [showBalance, setShowBalance] = useState(true);

  // Format the account number for display (e.g., **** **** **** 1234)
  const maskedNumber = "**** **** **** " + account.accountNumber.slice(-4);

  return (
    <Card className="w-full max-w-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-xl font-bold tracking-tight text-gray-700 dark:text-gray-200">
          {account.name}
        </CardTitle>
        <FiCreditCard className="h-6 w-6 text-indigo-500" />
      </CardHeader>

      <CardContent>
        <div className="flex items-end justify-between">
          <div className="text-4xl font-extrabold text-gray-900 dark:text-white">
            {showBalance
              ? `${account.currency} ${account.balance.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}`
              : "********"}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowBalance(!showBalance)}
            aria-label={showBalance ? "Hide balance" : "Show balance"}
            className="text-gray-500 dark:text-gray-400"
          >
            {showBalance ? (
              <HiOutlineEyeOff className="h-5 w-5" />
            ) : (
              <HiOutlineEye className="h-5 w-5" />
            )}
          </Button>
        </div>

        <p className="text-sm text-muted-foreground mt-4">
          Account No: <span className="font-mono">{maskedNumber}</span>
        </p>
      </CardContent>

      <CardFooter className="flex justify-between pt-4 border-t dark:border-gray-700">
        <Link href={`/accounts/${account.id}/deposit`}>
          <Button variant="outline" className="text-sm">
            <FaMoneyBillWave className="mr-2 h-4 w-4" /> Deposit
          </Button>
        </Link>
        <Button className="text-sm bg-indigo-500 hover:bg-indigo-600">
          Transfer
        </Button>
      </CardFooter>
    </Card>
  );
}
