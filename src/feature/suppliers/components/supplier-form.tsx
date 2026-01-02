// components/customer-form.tsx (Prettier and More Responsive)
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { createSupplier, updateSupplier } from "../actions/supplierActions";
import { useTransition, useState } from "react";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area"; // Import for scrollable content
import { SupplierFormSchema } from "../schema";
import { Supplier } from "../types";

type SupplierFormValues = z.infer<typeof SupplierFormSchema>;

export function SupplierFormDialog({
  supplier,
  onSave,
  trigger,
  open: openProp,
  onOpenChange,
}: {
  supplier?: Supplier;
  onSave?: (data: SupplierFormValues) => void;
  // Optional custom trigger element (will be passed as child to DialogTrigger when provided)
  trigger?: React.ReactNode;
  // Optional controlled open state
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [isPending, startTransition] = useTransition();
  // internal open state used when component is uncontrolled
  const [internalOpen, setInternalOpen] = useState(false);
  const controlled =
    typeof openProp === "boolean" && typeof onOpenChange === "function";
  const open = controlled ? (openProp as boolean) : internalOpen;
  const setOpen = controlled ? onOpenChange! : setInternalOpen;

  const form = useForm<SupplierFormValues>({
    resolver: zodResolver(SupplierFormSchema),
    defaultValues: supplier
      ? {
          ...supplier,
          // Coerce optional fields that might be null to empty strings so inputs stay controlled
          name: supplier.name ?? "",
          contactEmail: supplier.contactEmail ?? "",
          phoneNumber: supplier.phoneNumber ?? "",
          address: supplier.address ?? "",
        }
      : {
          name: "",
          contactEmail: "",
          phoneNumber: "",
          address: "",
        },
  });

  const onSubmit = (data: SupplierFormValues) => {
    startTransition(async () => {
      try {
        if (supplier) {
          // Ensure dateOfBirth is Date | undefined (not null)
          const updateData = {
            ...data,
          };
          await updateSupplier(supplier.id, updateData);
          toast.success("Supplier updated successfully");
        } else {
          // Ensure dateOfBirth is Date | undefined (not null)
          const createData = {
            ...data,
          };
          await createSupplier(createData);
          toast.success("Supplier created successfully");
          form.reset(form.formState.defaultValues); // Reset form after successful creation
        }
        if (onSave) {
          onSave(data);
        }
        setOpen(false); // Close dialog on success
      } catch (error) {
        // You might want to log the error for debugging
        console.error(error);
        toast.error("Failed to save supplier. Please check the form data.");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* The Dialog Trigger logic is already good, keeping it for flexibility.
        Added a dynamic class for the button based on the action.
      */}
      {trigger ? (
        <DialogTrigger asChild>{trigger}</DialogTrigger>
      ) : (
        <DialogTrigger asChild>
          <Button
            className={`font-semibold px-6 py-3 transition-colors`}
          >
            {supplier ? "Edit Supplier" : "Add New Supplier"}
          </Button>
        </DialogTrigger>
      )}

      <DialogContent className="sm:max-w-xl md:max-w-2xl lg:max-w-3xl p-8 rounded-xl shadow-2xl">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-3xl font-extrabold text-gray-800">
            {supplier ? "Edit Supplier Details" : "Add New Supplier"}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh] lg:max-h-[600px]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 pr-4 pb-4">
              <div className="p-6 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-xl font-bold text-blue-600 mb-5 border-b pb-2">
                  Contact Information
                </h3>
                
                {/* Responsive Grid: Two columns on medium screens and up */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Name (Required) */}
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium">Name <span className="text-red-500">*</span></FormLabel>
                        <FormControl>
                          <Input
                            placeholder="John Doe"
                            {...field}
                            value={field.value ?? ""}
                            className="h-10" // Consistent height
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Email (Required) */}
                  <FormField
                    control={form.control}
                    name="contactEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium">Email <span className="text-red-500">*</span></FormLabel>
                        <FormControl>
                          <Input
                            placeholder="john@example.com"
                            type="email"
                            // Adding toLowerCase on change for case-insensitive storage/validation
                            onChange={(e) => field.onChange(e.target.value.toLowerCase())}
                            value={field.value ?? ""}
                            className="h-10"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Phone */}
                  {/* Phone is full width on small screens and 1/2 on medium+ */}
                  <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <FormItem className="md:col-span-1">
                        <FormLabel className="text-sm font-medium">Phone</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="+1 234 567 890"
                            {...field}
                            value={field.value ?? ""}
                            className="h-10"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* === Address Section === */}
              <div className="p-6 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-xl font-bold text-blue-600 mb-5 border-b pb-2">
                  Address Details
                </h3>
                
                {/* Address field often needs more space, making it full width */}
                <div className="grid grid-cols-1 gap-6">
                  {/* Street Address */}
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium">Street Address</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="123 Main St, Apt 4B"
                            {...field}
                            value={field.value ?? ""}
                            className="h-10"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              <Button
                type="submit"
                className={`w-full text-lg h-12 font-bold mt-8 transition-opacity ${
                  isPending ? "opacity-70 cursor-not-allowed" : "opacity-100"
                }`}
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {supplier ? "Updating..." : "Creating..."}
                  </>
                ) : (
                  supplier ? "Save Changes" : "Create Supplier" // Clearer intent
                )}
              </Button>
            </form>
          </Form>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}