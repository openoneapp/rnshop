// Pseudocode / TypeScript Structure
import { prisma } from "./prisma";

/**
 * Generates a unique 14-digit account number.
 * Requires the Prisma Client to be passed in for a database collision check.
 */
export async function generateUnique14DigitNumber(): Promise<string> {
  const PREFIX = "1001"; // 4-digit bank/branch prefix (customize this)
  const REQUIRED_LENGTH = 14;
  const RANDOM_DIGITS_LENGTH = REQUIRED_LENGTH - PREFIX.length; // 10 digits needed

  let accountNumber = "";
  let isUnique = false;

  // Safety mechanism to prevent infinite loops (e.g., if the DB is full)
  let maxAttempts = 10;
  let attempts = 0;

  while (!isUnique && attempts < maxAttempts) {
    // 1. Generate the random part (10 digits)
    // Generate a random number between 10^9 (1 billion) and 10^10 - 1
    // This ensures a 10-digit number, padded with a leading 0 if needed.
    const min = Math.pow(10, RANDOM_DIGITS_LENGTH - 1);
    const max = Math.pow(10, RANDOM_DIGITS_LENGTH) - 1;
    const randomPart = Math.floor(Math.random() * (max - min + 1) + min);

    // 2. Construct the full 14-digit number
    // Use string padding to guarantee the correct length if the random number is too short
    const randomString = String(randomPart).padStart(RANDOM_DIGITS_LENGTH, '0');
    accountNumber = PREFIX + randomString;

    // 3. Check Database for Collision
    const existingAccount = await prisma.account.findUnique({
      where: { accountNumber: accountNumber },
    });

    if (!existingAccount) {
      isUnique = true;
    }

    attempts++;
  }

  if (!isUnique) {
    // A production application should handle this error gracefully (e.g., logging, alerting)
    throw new Error("Failed to generate a unique 14-digit account number after multiple attempts.");
  }

  return accountNumber;
}