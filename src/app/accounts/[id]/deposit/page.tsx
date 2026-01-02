import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ListOrdered, CheckCircle } from "lucide-react";
import { FaMoneyBillWave } from "react-icons/fa";
import { prisma } from "@/lib/prisma";
import { DepositForm } from "@/feature/account/components/depositForm";
import { createDeposit } from "@/feature/account/actions/depositActions";
import { Decimal } from "@prisma/client/runtime/library";

// --- Type Definitions ---
interface DepositTransaction {
  id: string;
  amount: Decimal;
  currency: string;
  createdAt: Date;
}

// Define the component
export default async function DepositPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const account = await prisma.account.findUnique({
    where: { id },
  });

  if (!account) {
    return <div>Account not found</div>;
  }

  // Fetch recent deposit transactions for this account
  const history: DepositTransaction[] = await prisma.transactionDetail.findMany({
    where: {
      accountId: account.accountNumber,
      category: "deposit",
    },
    select: {
      id: true,
      amount: true,
      currency: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  const accForm = {
    currency: account.currency,
    accountNumber: account.accountNumber,
    id: account.id,
  };

  const createDepositWithAcc = createDeposit.bind(null, accForm);

  return (
    <main className="flex justify-center items-start">
      <div className="grid w-full max-w-4xl gap-8 lg:grid-cols-2">
        {/* === Deposit Form Card (Left/Top) === */}
        <Card className="shadow-xl">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-fit p-3 rounded-full bg-blue-100 text-blue-600">
              <FaMoneyBillWave className="h-8 w-8" />
            </div>
            <CardTitle className="text-3xl font-bold tracking-tight">
              Deposit Funds
            </CardTitle>
            <CardDescription>
              Account ID:{" "}
              <span className="font-mono text-sm break-all text-gray-700">
                {account.accountNumber}
              </span>
            </CardDescription>
          </CardHeader>
          <DepositForm action={createDepositWithAcc} account={accForm} />
        </Card>

        {/* === Deposit History Card (Right/Bottom) === */}
        <Card className="shadow-xl">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <ListOrdered className="h-6 w-6 text-gray-600" />
              <CardTitle className="text-2xl font-semibold">
                Recent Deposit History
              </CardTitle>
            </div>
            <CardDescription>
              Last {history.length} transactions for this account.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-0">
            {history.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No deposit history found for this account.
              </p>
            ) : (
              <ScrollArea className="h-[300px] w-full pr-4">
                <div className="space-y-4">
                  {history.map((tx, index) => (
                    <div key={tx.id}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <div>
                            <p className="text-lg font-medium text-green-700">
                              {Number(tx.amount).toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}{" "}
                              {tx.currency}
                            </p>
                            <p className="text-sm text-gray-500">
                              {new Date(tx.createdAt).toLocaleDateString(
                                "en-US",
                                {
                                  year: "numeric",
                                  month: "short",
                                  day: "2-digit",
                                }
                              )}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full`}
                        >
                          Completed
                        </span>
                      </div>
                      {index < history.length - 1 && (
                        <Separator className="my-4" />
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
