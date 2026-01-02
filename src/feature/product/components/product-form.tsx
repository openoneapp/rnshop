"use client";
import { useState, useTransition, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Category, Product } from "../types";
import { createProduct, updateProduct } from "../actions/productActions";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckSquare, Image, Package, Tag } from "lucide-react";
import { BsCurrencyExchange } from "react-icons/bs";
import { ProductFormSchema, ProductFormValues } from "../schema";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ProductFormDialog({
  category,
  product,
  onSave,
  trigger,
  open: openProp,
  onOpenChange,
}: {
  category?: Category[];
  product?: Product;
  onSave?: (data: ProductFormValues) => void;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [isPending, startTransition] = useTransition();
  const [mounted, setMounted] = useState(false);
  const [internalOpen, setInternalOpen] = useState(openProp ?? false);
  const [currency, setCurrency] = useState<"USD" | "KHR">("USD");

  const controlled =
    typeof openProp === "boolean" && typeof onOpenChange === "function";
  const open = controlled ? (openProp as boolean) : internalOpen;
  const setOpen = controlled ? onOpenChange! : setInternalOpen;

  useEffect(() => {
    setMounted(true);
  }, []);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(ProductFormSchema),
    defaultValues: product
      ? {
          ...product,
          unitCost: product.unitCost ? Number(product.unitCost) : 0.0,
          unitPrice: product.unitPrice ? Number(product.unitPrice) : 0.0,
          imageUrl: product.imageUrl ? String(product.imageUrl) : "",
          sku: product.sku ? product.sku.toString() : "",
          description: product.description
            ? product.description.toString()
            : "",
          currency: product.currency ? product.currency.toString() : "USD",
          isActive:
            typeof product.isActive === "boolean" ? product.isActive : true,
          categoryId: product.categoryId ? product.categoryId.toString() : "",
        }
      : {
          name: "",
          unitCost: 0.0,
          unitPrice: 0.0,
          // --- New Defaults ---
          sku: "",
          description: "",
          currency: "USD",
          isActive: true,
          imageUrl: "",
          categoryId: "",
        },
  });

  const onSubmit = async (data: ProductFormValues) => {
    try {
      if (product) {
        const result = await updateProduct(product.id, data);
        if (result.error) {
          toast.error(result.error);
        } else {
          toast.success("Product updated successfully");
        }
        console.log("Update result:", result);
      } else {
        await createProduct(data);
        toast.success("Product created successfully");
        form.reset();
      }
      onSave?.(data);
      setOpen(false);
    } catch (error) {
      console.error(error);
      toast.error("Failed to save product.");
    }
  };

  if (!mounted) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="font-semibold px-4 py-2">
            {product ? "Edit Product" : "Add New Product"}
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg md:max-w-xl p-6">
        {" "}
        {/* Adjusted max-width and padding */}
        <DialogHeader className="mb-4">
          <DialogTitle className="text-2xl font-bold">
            {product ? "Edit Product Details" : "Add New Product"}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Tabs
              defaultValue="general"
              className="w-full flex-grow flex flex-col"
            >
              <div className="border-b px-6">
                <TabsList className="grid w-full grid-cols-2 h-10">
                  <TabsTrigger
                    value="general"
                    className="flex items-center space-x-2"
                  >
                    <Tag className="w-4 h-4" />
                    <span>General Info</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="media"
                    className="flex items-center space-x-2"
                  >
                    <Image className="w-4 h-4" />
                    <span>Media & Settings</span>
                  </TabsTrigger>
                </TabsList>
              </div>

              <ScrollArea className="h-[60vh] p-6">
                <TabsContent value="general" className="mt-0">
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-800 border-b pb-2">
                      Basic Information
                    </h3>
                    <div className="grid grid-cols-1">
                      {/* Name */}
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium">
                              Name*
                            </FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Package className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                  placeholder="Product Name"
                                  className="pl-10"
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    {/* Basic Grid Layout: 3 Columns on larger screens */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      <FormField
                        control={form.control}
                        name="currency"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Currency</FormLabel>
                            <Select
                              onValueChange={field.onChange} // <--- Key: Use field.onChange
                              defaultValue={field.value} // <--- Key: Use field.value for the default
                              value={field.value} // It's often safer to use value={field.value} for controlled behavior
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a Currency" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="USD">USD</SelectItem>
                                <SelectItem value="KHR">KHR</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      {/* unitCost */}
                      <FormField
                        control={form.control}
                        name="unitCost"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium">
                              Cost ({form.getValues("currency")})*
                            </FormLabel>
                            <FormControl>
                              <div className="relative">
                                <BsCurrencyExchange className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                  type="number"
                                  placeholder="99.99"
                                  className="pl-10"
                                  {...field}
                                  // Use Number() for the value in number inputs
                                  value={field.value}
                                  onChange={(e) =>
                                    field.onChange(
                                      e.target.value
                                        ? parseFloat(e.target.value)
                                        : 0
                                    )
                                  }
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      {/* unitPrice */}
                      <FormField
                        control={form.control}
                        name="unitPrice"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium">
                              Price ({form.getValues("currency")})*
                            </FormLabel>
                            <FormControl>
                              <div className="relative">
                                <BsCurrencyExchange className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                  type="number"
                                  placeholder="99.99"
                                  className="pl-10"
                                  {...field}
                                  // Use Number() for the value in number inputs
                                  value={field.value}
                                  onChange={(e) =>
                                    field.onChange(
                                      e.target.value
                                        ? parseFloat(e.target.value)
                                        : 0
                                    )
                                  }
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* SKU */}
                    <FormField
                      control={form.control}
                      name="sku"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium">
                            SKU (Stock Keeping Unit)
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., ABC-12345" {...field} />
                          </FormControl>
                          <FormDescription>
                            Optional unique code to track the product inventory.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Description (takes full width) */}
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium">
                            Description
                          </FormLabel>
                          <FormControl>
                            <textarea
                              placeholder="Describe your product in detail..."
                              rows={5}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="media" className="mt-0">
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-800 border-b pb-2">
                      Media & Status
                    </h3>

                    {/* Image URL */}
                    <FormField
                      control={form.control}
                      name="imageUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium">
                            Main Image URL
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="https://example.com/product-image.jpg"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            The direct URL for the main product image.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Category ID (Placeholder, assumes Select component) */}
                    <FormField
                      control={form.control}
                      name="categoryId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category</FormLabel>
                          <Select
                            onValueChange={field.onChange} // <--- Key: Use field.onChange
                            defaultValue={field.value} // <--- Key: Use field.value for the default
                            value={field.value} // It's often safer to use value={field.value} for controlled behavior
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a theme" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {category?.map((cat) => (
                                <SelectItem key={cat.id} value={cat.id}>
                                  {cat.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            Select the theme for your dashboard.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Is Active Switch */}
                    <div className="pt-4">
                      <FormField
                        control={form.control}
                        name="isActive"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-center justify-between rounded-xl border p-4 shadow-sm bg-gray-50/50">
                            <div className="space-y-0.5">
                              <FormLabel className="text-lg font-bold flex items-center gap-2">
                                <CheckSquare className="w-5 h-5 text-green-600" />
                                Active Status
                              </FormLabel>
                              <FormDescription>
                                Toggle to set product
                                **visibility/availability** on the storefront.
                              </FormDescription>
                            </div>
                            <FormControl>
                              <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                aria-label="Product Active Status"
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </TabsContent>
              </ScrollArea>
            </Tabs>

            {/* Footer Button (Outside ScrollArea) */}
            <div className="p-6 border-t bg-gray-50">
              <Button
                type="submit"
                className="w-full text-lg font-bold transition-all duration-300"
                disabled={isPending || !form.formState.isDirty} // Disable if clean or pending
              >
                {isPending
                  ? product
                    ? "Updating..."
                    : "Creating..."
                  : product
                  ? "Save Changes"
                  : "Create Product"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
