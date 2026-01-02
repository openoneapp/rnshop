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
import { Customer } from "../types";
import { createCustomer, updateCustomer } from "../actions/customerActions";
import { useTransition, useState } from "react";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area"; // Import for scrollable content
import { Switch } from "@/components/ui/switch"; // Import for boolean field
// NOTE: You will need to create/install a DatePicker component
// import { DatePicker } from "@/components/ui/date-picker"; // Conceptual component

// Define Schema (based on Prisma model)
// Added a transformation for dateOfBirth to handle potential string/Date objects
const CustomerFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
  dateOfBirth: z.date().nullable().optional(), // Using nullable for better default handling
  gender: z.string().optional(),
  companyName: z.string().optional(),
  website: z.string().optional(),
  notes: z.string().optional(),
  isActive: z.boolean().optional(),
});

type CustomerFormValues = z.infer<typeof CustomerFormSchema>;

export function CustomerFormDialog({
  customer,
  onSave,
  trigger,
  open: openProp,
  onOpenChange,
}: {
  customer?: Customer;
  onSave?: (data: CustomerFormValues) => void;
  // Optional custom trigger element (will be passed as child to DialogTrigger when provided)
  trigger?: React.ReactNode;
  // Optional controlled open state
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [isPending, startTransition] = useTransition();
  // internal open state used when component is uncontrolled
  const [internalOpen, setInternalOpen] = useState(false);
  const controlled = typeof openProp === "boolean" && typeof onOpenChange === "function";
  const open = controlled ? (openProp as boolean) : internalOpen;
  const setOpen = controlled ? onOpenChange! : setInternalOpen;

  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(CustomerFormSchema),
    defaultValues: customer
      ? {
          ...customer,
          // Coerce optional fields that might be null to empty strings so inputs stay controlled
          email: customer.email ?? "",
          phone: customer.phone ?? "",
          address: customer.address ?? "",
          city: customer.city ?? "",
          state: customer.state ?? "",
          country: customer.country ?? "",
          postalCode: customer.postalCode ?? "",
          // Ensure dateOfBirth is a Date object or null
          dateOfBirth: customer.dateOfBirth ? new Date(customer.dateOfBirth) : null,
          gender: customer.gender ?? "",
          companyName: customer.companyName ?? "",
          website: customer.website ?? "",
          notes: customer.notes ?? "",
          isActive: customer.isActive ?? true, // Default to true if not provided
        }
      : {
          name: "",
          email: "",
          // Set optional strings to empty string so inputs are controlled
          phone: "",
          address: "",
          city: "",
          state: "",
          country: "",
          postalCode: "",
          dateOfBirth: null, // Null is often preferred for DatePicker initial state
          gender: "",
          companyName: "",
          website: "",
          notes: "",
          isActive: true,
        },
  });

  const onSubmit = (data: CustomerFormValues) => {
    startTransition(async () => {
      try {
        if (customer) {
          // Ensure dateOfBirth is Date | undefined (not null)
          const updateData = {
            ...data,
            dateOfBirth: data.dateOfBirth ?? undefined,
          };
          await updateCustomer(customer.id, updateData);
          toast.success("Customer updated successfully");
        } else {
          // Ensure dateOfBirth is Date | undefined (not null)
          const createData = {
            ...data,
            dateOfBirth: data.dateOfBirth ?? undefined,
          };
          await createCustomer(createData);
          toast.success("Customer created successfully");
          form.reset(form.formState.defaultValues); // Reset form after successful creation
        }
        if (onSave) {
          onSave(data);
        }
        setOpen(false); // Close dialog on success
      } catch (error) {
        // You might want to log the error for debugging
        console.error(error);
        toast.error("Failed to save customer. Please check the form data.");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Only render a trigger if provided; when using controlled open you may open the dialog externally */}
      {trigger ? (
        <DialogTrigger asChild>
          {trigger}
        </DialogTrigger>
      ) : (
        <DialogTrigger asChild>
          <Button className="font-semibold px-4 py-2">
            {customer ? "Edit Customer" : "Add New Customer"}
          </Button>
        </DialogTrigger>
      )}
      {/* Increased max-width for better display of multiple fields */}
      <DialogContent className="sm:max-w-lg md:max-w-xl p-6"> 
        <DialogHeader className="mb-4">
          <DialogTitle className="text-2xl font-bold">
            {customer ? "Edit Customer Details" : "Add New Customer"}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[70vh] pr-4"> {/* Added ScrollArea for long form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

              {/* === Personal Information Section === */}
              <div className="space-y-4 border-b pb-4">
                <h3 className="text-lg font-semibold text-gray-700">Personal Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name (Required) */}
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name*</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} value={field.value ?? ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Email (Required) */}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email*</FormLabel>
                        <FormControl>
                          {/* Use field.onChange(event.target.value.toLowerCase()) for case-insensitive emails */}
                          <Input
                            placeholder="john@example.com"
                            type="email"
                            {...field}
                            value={field.value ?? ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Phone */}
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone</FormLabel>
                        <FormControl>
                          <Input placeholder="+1 234 567 890" {...field} value={field.value ?? ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Date of Birth (Using native date input) */}
                  <FormField
                    control={form.control}
                    name="dateOfBirth"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Date of Birth</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            value={field.value ? new Date(field.value).toISOString().split("T")[0] : ""}
                            onChange={e => field.onChange(e.target.value ? new Date(e.target.value) : null)}
                            placeholder="Pick a date"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Gender */}
                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gender</FormLabel>
                        <FormControl>
                          {/* Could be replaced with a Select/RadioGroup for better UX */}
                          <Input placeholder="Male / Female / Other" {...field} value={field.value ?? ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* === Address Section === */}
              <div className="space-y-4 border-b pb-4">
                <h3 className="text-lg font-semibold text-gray-700">Address</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Address */}
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem className="sm:col-span-2"> {/* Full width on small screens */}
                        <FormLabel>Street Address</FormLabel>
                        <FormControl>
                          <Input placeholder="123 Main St" {...field} value={field.value ?? ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* City */}
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>City</FormLabel>
                        <FormControl>
                          <Input placeholder="San Francisco" {...field} value={field.value ?? ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* State */}
                  <FormField
                    control={form.control}
                    name="state"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>State / Province</FormLabel>
                        <FormControl>
                          <Input placeholder="CA" {...field} value={field.value ?? ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Postal Code */}
                  <FormField
                    control={form.control}
                    name="postalCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Postal Code</FormLabel>
                        <FormControl>
                          <Input placeholder="94103" {...field} value={field.value ?? ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Country */}
                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Country</FormLabel>
                        <FormControl>
                          <Input placeholder="USA" {...field} value={field.value ?? ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* === Business & Notes Section === */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-700">Business & Status</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company Name */}
                  <FormField
                    control={form.control}
                    name="companyName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Acme Inc." {...field} value={field.value ?? ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Website */}
                  <FormField
                    control={form.control}
                    name="website"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Website</FormLabel>
                        <FormControl>
                          <Input placeholder="https://acme.com" {...field} value={field.value ?? ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Notes (Full width) */}
                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Notes</FormLabel>
                      <FormControl>
                        {/* Using a textarea would be better for notes, but keeping Input for simplicity */}
                        <Input placeholder="Notes about the customer" {...field} value={field.value ?? ""} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* isActive (Switch component for better boolean UX) */}
                <FormField
                  control={form.control}
                  name="isActive"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                      <div className="space-y-0.5">
                        <FormLabel>Customer Active</FormLabel>
                        <div className="text-sm text-muted-foreground">
                          {field.value ? "The customer is currently active." : "The customer is currently inactive."}
                        </div>
                      </div>
                      <FormControl>
                        <Switch
                          checked={!!field.value}
                          onCheckedChange={(v) => field.onChange(Boolean(v))}
                          // This keeps the input for RHF but hides it visually
                          aria-label="Toggle customer status"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full text-lg h-12" disabled={isPending}>
                {isPending
                  ? customer ? "Updating..." : "Creating..."
                  : "Save Customer"}
              </Button>
            </form>
          </Form>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

// NOTE: You'll need to update the import for your DatePicker component
// and ensure you have the `ScrollArea` and `Switch` components available in your ui directory.