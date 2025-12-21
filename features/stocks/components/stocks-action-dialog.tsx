"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { Input } from "~/components/ui/input";
import { Stock, Product } from "@prisma/client";
import { StockFormValues, stockSchema } from "../data/schema";
import { createStock, updateStock } from "~/app/actions/stock-action";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "~/components/ui/field";
import { toast } from "sonner";
import { SelectDropdown } from "~/components/select-dropdown";
import { useEffect, useState } from "react";
import { getProducts } from "~/app/actions/product-action";
import { DatePicker } from "~/components/date-picker";

type StockWithProduct = Stock & {
  product: Product;
};

type StockActionDialogProps = {
  currentStock?: StockWithProduct;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function StocksActionDialog({
  currentStock,
  open,
  onOpenChange,
}: StockActionDialogProps) {
  const isEdit = !!currentStock;
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);

  const form = useForm<StockFormValues>({
    resolver: zodResolver(stockSchema) as never,
    defaultValues: isEdit
      ? {
          productId: currentStock.productId,
          quantity: currentStock.quantity.toString(),
          date: new Date(currentStock.date),
          isEdit: true,
        }
      : {
          productId: "",
          quantity: "",
          date: new Date(),
          isEdit: false,
        },
  });

  // Load products
  useEffect(() => {
    const loadProducts = async () => {
      setIsLoadingProducts(true);
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error loading products:", error);
        toast.error("Gagal memuat daftar produk");
      } finally {
        setIsLoadingProducts(false);
      }
    };

    if (open) {
      loadProducts();
    }
  }, [open]);

  const onSubmit = async (values: StockFormValues) => {
    try {
      const formData = new FormData();

      formData.append("productId", values.productId);
      formData.append("quantity", values.quantity);
      formData.append("date", values.date.toISOString());

      if (isEdit && currentStock) {
        await updateStock(currentStock.id, formData);
      } else {
        await createStock(formData);
      }

      toast.success("Stok berhasil disimpan.");
      form.reset();
      onOpenChange(false);
    } catch (error) {
      console.error("Error saving stock:", error);
      toast.error("Gagal menyimpan stok. Silakan coba lagi.");
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        form.reset();
        onOpenChange(state);
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-start">
          <DialogTitle>
            {isEdit ? "Ubah Stok" : "Tambah Stok Masuk"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Ubah data stok disini. "
              : "Tambah stok masuk baru di sini. "}
            Klik simpan jika sudah selesai.
          </DialogDescription>
        </DialogHeader>
        <form
          id="stock-form"
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-2 py-1"
        >
          <FieldGroup className="gap-4">
            {/* Produk */}
            <Controller
              name="productId"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Produk</FieldLabel>
                  <SelectDropdown
                    value={field.value}
                    onValueChange={field.onChange}
                    items={products.map((product) => ({
                      label: product.name,
                      value: product.id,
                    }))}
                    placeholder="Pilih produk"
                    isPending={isLoadingProducts}
                    disabled={isEdit} // Tidak bisa ubah produk saat edit
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Jumlah */}
            <Controller
              name="quantity"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Jumlah</FieldLabel>
                  <Input
                    type="number"
                    inputMode="numeric"
                    placeholder="100"
                    {...field}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Tanggal */}
            <Controller
              name="date"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Tanggal</FieldLabel>
                  <DatePicker
                    selected={field.value}
                    onSelect={field.onChange}
                    placeholder="Pilih tanggal masuk"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
        <DialogFooter>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => form.reset()}
            >
              Reset
            </Button>
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              form="stock-form"
            >
              {form.formState.isSubmitting ? "Menyimpan..." : "Simpan"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
