"use client";

import { Button } from "@/components/ui/button";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";

export const DepositForm = ({
  action,
  account,
}: {
  action: (formData: FormData) => Promise<void>;
  account: { currency: string; id: string; accountNumber: string };
}) => {
  return (
    <form action={action}>
      <CardContent className="space-y-6">
        <div className="grid w-full items-center gap-2">
          <Label htmlFor="depositAmount" className="text-base font-semibold">
            Deposit Amount ({account.currency})
          </Label>
          <Input
            id="depositAmount"
            name="depositAmount"
            type="number"
            placeholder="0.00"
            min="0.01"
            step="0.01"
            required
            className="h-12 text-lg focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <p className="text-sm text-gray-500 mt-2 text-center">
          {account.currency === "KHR"
            ? "The default currency for this account is KHR (Cambodian Riel)."
            : "The default currency for this account is USD (United States Dollar)."}
        </p>
      </CardContent>

      <CardFooter>
        <SubmitButton />
      </CardFooter>
    </form>
  );
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700 transition- mt-2"
    >
      {pending ? (
        <span className="flex items-center justify-center">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing...
        </span>
      ) : (
        <span className="flex items-center justify-center">
          <CheckCircle className="mr-2 h-5 w-5" /> Deposit
        </span>
      )}
    </Button>
  );
}
