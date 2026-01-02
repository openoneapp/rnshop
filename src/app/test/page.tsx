import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Clock } from "lucide-react";
import { FaMoneyBill } from "react-icons/fa";

// Mock data (replace with actual data fetching)
const accountData = {
  accountNumber: "1001-XXXX-XXXX-1234",
  balance: 1250000.50,
  currency: "KHR",
  name: "Checking Account",
  createdAt: "2023-01-15",
};

export default async function TestPage() {
  const accounts = await prisma.account.findMany();
  console.log(accounts);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Account Overview</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Card 1: Current Balance */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Balance</CardTitle>
            <FaMoneyBill className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {accountData.balance.toLocaleString('en-US', { style: 'currency', currency: 'KHR' })}
            </div>
            <p className="text-xs text-muted-foreground pt-1">
              Main {accountData.name} <Badge variant="secondary">{accountData.currency}</Badge>
            </p>
          </CardContent>
        </Card>

        {/* Card 2: Account Number */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Account Number</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-semibold tracking-widest pt-1">
              {accountData.accountNumber}
            </div>
            <p className="text-xs text-muted-foreground pt-1">
              For incoming transfers
            </p>
          </CardContent>
        </Card>

        {/* Card 3: Account Since */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Account Created</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-semibold pt-1">
              {accountData.createdAt}
            </div>
            <p className="text-xs text-muted-foreground pt-1">
              Date account was opened
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Placeholder for Recent Transactions Table (using Table component) */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>A list of your last 5 transactions.</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Implement shadcn/ui Table here with columns for Date, Description, Amount, Currency */}
          <div className="h-48 flex items-center justify-center border rounded-lg bg-muted/50">
            <p className="text-muted-foreground">Transaction data table goes here...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
