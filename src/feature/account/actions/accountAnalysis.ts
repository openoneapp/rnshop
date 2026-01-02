import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

const DEFAULT_BASE_CURRENCY = "KHR";

interface CreditDebitSummary {
  period: string;
  credit: number;
  debit: number;
}

const getPeriodBoundaries = (
  period: "today" | "week" | "month" | "year"
): { gte: Date; lt: Date } => {
  const now = new Date();
  let gte: Date;
  let lt: Date;

  switch (period) {
    case "today":
      gte = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      lt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      break;
    case "week": {
      const day = now.getDay();
      const diff = now.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
      gte = new Date(now.getFullYear(), now.getMonth(), diff);
      lt = new Date(gte);
      lt.setDate(gte.getDate() + 7);
      break;
    }
    case "month":
      gte = new Date(now.getFullYear(), now.getMonth(), 1);
      lt = new Date(now.getFullYear(), now.getMonth() + 1, 1);
      break;
    case "year":
      gte = new Date(now.getFullYear(), 0, 1);
      lt = new Date(now.getFullYear() + 1, 0, 1);
      break;
    default:
      gte = new Date();
      lt = new Date();
  }
  return { gte, lt };
};

async function fetchAnalysisData(
  userId: number, // 🎯 New: User ID to filter by
  baseCurrency: string, // 🎯 New: The currency to normalize amounts to
  period: "today" | "week" | "month" | "year"
): Promise<CreditDebitSummary> {
  const { gte, lt } = getPeriodBoundaries(period);

  const currencyConversionSQL =
    baseCurrency === "KHR"
      ? Prisma.raw(
          `SUM(CASE WHEN td.currency = 'USD' THEN td.amount * 4000 ELSE td.amount END)`
        )
      : Prisma.raw(
          `SUM(CASE WHEN td.currency = 'KHR' THEN td.amount / 4000 ELSE td.amount END)`
        );

  const rawResults = await prisma.$queryRaw<any[]>`
  SELECT
    td.type,
    ${currencyConversionSQL} AS total_amount
  FROM
    "TransactionDetail" td
  INNER JOIN
    "Account" a ON td."accountId" = a.accountNumber
  WHERE
    a."userId" = ${userId}
    AND td."createdAt" >= ${gte}
    AND td."createdAt" < ${lt}
  GROUP BY
    td.type
  ORDER BY
    td.type;
`;

  // Process raw results into the required structure
  const summary: CreditDebitSummary = { period, credit: 0, debit: 0 };
  for (const row of rawResults) {
    // Handle different possible representations returned by $queryRaw:
    // - Prisma Decimal objects with .toNumber()
    // - strings (e.g. numeric text from the DB)
    // - numbers
    // - null/undefined
    const rawAmount = (row as any).total_amount;
    let amount = 0;

    if (rawAmount == null) {
      amount = 0;
    } else if (
      typeof rawAmount === "object" &&
      typeof (rawAmount as any).toNumber === "function"
    ) {
      // Prisma Decimal instance
      amount = (rawAmount as any).toNumber();
    } else {
      // string or number
      amount = Number(rawAmount);
      if (Number.isNaN(amount)) amount = 0;
    }

    if (typeof row.type === "string" && row.type.toLowerCase() === "credit") {
      summary.credit = amount;
    } else if (
      typeof row.type === "string" &&
      row.type.toLowerCase() === "debit"
    ) {
      summary.debit = amount;
    }
  }

  return summary;
}

export async function getAllAccountAnalysis(
  userId: number, // 🎯 Requires User ID
  userBaseCurrency: string = DEFAULT_BASE_CURRENCY // 🎯 Optional Base Currency (defaults to KHR)
) {
  const currency = userBaseCurrency;

  const [today, thisWeek, thisMonth, thisYear] = await Promise.all([
    fetchAnalysisData(userId, currency, "today"),
    fetchAnalysisData(userId, currency, "week"),
    fetchAnalysisData(userId, currency, "month"),
    fetchAnalysisData(userId, currency, "year"),
  ]);

  // Transform into the final data array structure for the chart
  return {
    // Return the currency used for context in the frontend
    baseCurrency: currency,
    data: [
      { period: "Today", Credit: today.credit, Debit: today.debit },
      { period: "This Week", Credit: thisWeek.credit, Debit: thisWeek.debit },
      {
        period: "This Month",
        Credit: thisMonth.credit,
        Debit: thisMonth.debit,
      },
      { period: "This Year", Credit: thisYear.credit, Debit: thisYear.debit },
    ],
  };
}
