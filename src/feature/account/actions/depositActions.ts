"use server";

import { prisma } from "@/lib/prisma";
import { Decimal } from "@prisma/client/runtime/library";
import { revalidatePath } from "next/cache";

export async function createDeposit(
  accForm: { id: string; accountNumber: string; currency: string },
  formData: FormData
) {
  const amountValue = formData.get("depositAmount");
  if (
    typeof amountValue !== "string" ||
    isNaN(Number(amountValue)) ||
    Number(amountValue) <= 0
  ) {
    throw new Error("Invalid deposit amount");
  }
  const amount: Decimal = new Decimal(amountValue);

  const tranCredit = await prisma.transaction.create({
    data: {
      debitAccountId: accForm.accountNumber,
      debitAmount: 1,
      debitCurrency: accForm.currency,
      CreditAccountId: accForm.accountNumber,
      description: "Deposit Fund",
      transactions: {
        create: [
          {
            amount: amount,
            currency: accForm.currency,
            exchangeRate: 1,
            type: "credit",
            category: "deposit",
            accountId: accForm.accountNumber,
            description: "Deposit Fund",
          },
        ],
      },
    },
  });

  if (!tranCredit) {
    throw new Error("Failed to create deposit transaction");
  }

  // Update account balance
  await prisma.account.update({
    where: { id: accForm.id },
    data: {
      balance: {
        increment: Number(amount),
      },
    },
  });

  revalidatePath(`/accounts/${accForm.id}/deposit`);
  revalidatePath(`/accounts/${accForm.id}`);
  revalidatePath(`/accounts`);
  return;
}
