import { prisma } from "@/lib/prisma";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wallet2 } from "lucide-react";
import { FaMoneyBillWave } from "react-icons/fa";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AccountAnalysisChart } from "@/feature/account/components/account-analysis-chart";
import { getAllAccountAnalysis } from "@/feature/account/actions/accountAnalysis";

export default async function TestPage() {
  const accounts = await prisma.account.findMany();
  const analysisDataKHR = await getAllAccountAnalysis(1, "KHR");
  const analysisDataUSD = await getAllAccountAnalysis(1, "USD");

  if (!accounts) return;
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Account Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Card 1: Current Balance */}
        {accounts.map((account) => (
          <Link href={`accounts/${account.id}`} key={account.id}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Current Balance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold flex flex-col">
                  <div className="flex items-center gap-2">
                    <Wallet2 className="h-5 w-5 text-muted-foreground" />
                    <div className="text-lg font-semibold tracking-widest pt-1">
                      {account.accountNumber}
                    </div>
                  </div>
                  <span className="flex items-center gap-2">
                    <FaMoneyBillWave className="h-5 w-5 text-muted-foreground" />
                    {Number(account.balance).toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground pt-1">
                  Main {account.name}{" "}
                  <Badge variant="secondary">{account.currency}</Badge>
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Placeholder for Recent Transactions Table (using Table component) */}

      {/* Implement shadcn/ui Table here with columns for Date, Description, Amount, Currency */}

      <Tabs defaultValue="KHR" className="w-full">
        <TabsList>
          <TabsTrigger value="KHR">Currency KHR</TabsTrigger>
          <TabsTrigger value="USD">Currency USD</TabsTrigger>
        </TabsList>
        <TabsContent value="KHR">
          <AccountAnalysisChart
            data={analysisDataKHR.data}
            baseCurrency={analysisDataKHR.baseCurrency}
          />
        </TabsContent>
        <TabsContent value="USD">
          <AccountAnalysisChart
            data={analysisDataUSD.data}
            baseCurrency={analysisDataUSD.baseCurrency}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
