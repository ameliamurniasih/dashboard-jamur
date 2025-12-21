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
import { Product } from "@prisma/client";
import { TransactionFormValues, transactionSchema } from "../data/schema";
import {
  createTransaction,
  updateTransaction,
  getAvailableStock,
} from "~/app/actions/transaction-action";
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
import { Badge } from "~/components/ui/badge";
import { DatePicker } from "~/components/date-picker";
import type { FlattenedTransaction } from "../data/schema";

type TransactionActionDialogProps = {
  currentTransaction?: FlattenedTransaction;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function TransactionsActionDialog({
  currentTransaction,
  open,
  onOpenChange,
}: TransactionActionDialogProps) {
  const isEdit = !!currentTransaction;
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);
  const [availableStock, setAvailableStock] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema) as never,
    defaultValues: isEdit
      ? {
          productId: currentTransaction.productId,
          quantity: currentTransaction.quantity.toString(),
          unitPrice: currentTransaction.unitPrice.toString(),
          date: new Date(currentTransaction.date),
          isEdit: true,
        }
      : {
          productId: "",
          quantity: "",
          unitPrice: "",
          date: new Date(),
          isEdit: false,
        },
  });

  const watchedProductId = form.watch("productId");
  const watchedQuantity = form.watch("quantity");
  const watchedUnitPrice = form.watch("unitPrice");

  // Calculate total price
  const totalPrice =
    watchedQuantity && watchedUnitPrice
      ? Number(watchedQuantity) * Number(watchedUnitPrice)
      : 0;

  // Check if quantity exceeds available stock
  const isQuantityExceedingStock =
    watchedQuantity &&
    availableStock !== null &&
    Number(watchedQuantity) > availableStock;

  // Check if product is out of stock
  const isOutOfStock = availableStock === 0;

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

  // Load available stock when product changes
  useEffect(() => {
    const loadAvailableStock = async () => {
      if (watchedProductId) {
        try {
          const stock = await getAvailableStock(watchedProductId);
          setAvailableStock(stock);

          const product = products.find((p) => p.id === watchedProductId);
          setSelectedProduct(product || null);

          // Auto-fill unit price with product price if creating new transaction
          if (!isEdit && product) {
            form.setValue("unitPrice", product.price);
          }

          // Show toast if product is out of stock
          if (stock === 0) {
            toast.error("Produk ini tidak tersedia (stok habis)");
          }
        } catch (error) {
          console.error("Error loading stock:", error);
        }
      } else {
        setAvailableStock(null);
        setSelectedProduct(null);
      }
    };

    loadAvailableStock();
  }, [watchedProductId, products, isEdit, form]);

  // Show warning when quantity exceeds stock
  useEffect(() => {
    if (isQuantityExceedingStock) {
      toast.warning(
        `Jumlah melebihi stok tersedia (${availableStock} ${selectedProduct?.unit || ""})`,
      );
    }
  }, [isQuantityExceedingStock, availableStock, selectedProduct?.unit]);

  const onSubmit = async (values: TransactionFormValues) => {
    // Double check stock availability before submitting
    if (isOutOfStock) {
      toast.error("Tidak dapat menyimpan transaksi. Produk tidak tersedia.");
      return;
    }

    if (isQuantityExceedingStock) {
      toast.error(
        `Tidak dapat menyimpan transaksi. Jumlah melebihi stok tersedia (${availableStock} ${selectedProduct?.unit || ""})`,
      );
      return;
    }

    try {
      const formData = new FormData();

      formData.append("productId", values.productId);
      formData.append("quantity", values.quantity);
      formData.append("unitPrice", values.unitPrice);
      formData.append("date", values.date.toISOString());

      if (isEdit && currentTransaction) {
        await updateTransaction(currentTransaction.id, formData);
      } else {
        await createTransaction(formData);
      }

      toast.success("Transaksi berhasil disimpan.");
      form.reset();
      onOpenChange(false);
    } catch (error) {
      console.error("Error saving transaction:", error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Gagal menyimpan transaksi. Silakan coba lagi.";
      toast.error(errorMessage);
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
            {isEdit ? "Ubah Transaksi" : "Tambah Transaksi Baru"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Ubah data transaksi disini. "
              : "Tambah transaksi penjualan baru di sini. "}
            Klik simpan jika sudah selesai.
          </DialogDescription>
        </DialogHeader>
        <form
          id="transaction-form"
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
                  {availableStock !== null && (
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-muted-foreground text-sm">
                        Stok tersedia:
                      </span>
                      <Badge
                        variant={
                          availableStock === 0
                            ? "destructive"
                            : availableStock <= 10
                              ? "warning"
                              : "success"
                        }
                      >
                        {availableStock} {selectedProduct?.unit || ""}
                      </Badge>
                    </div>
                  )}
                </Field>
              )}
            />

            {/* Jumlah */}
            <Controller
              name="quantity"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid || isQuantityExceedingStock}
                >
                  <FieldLabel>Jumlah</FieldLabel>
                  <Input
                    type="number"
                    inputMode="numeric"
                    placeholder="10"
                    disabled={isOutOfStock}
                    {...field}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                  {isQuantityExceedingStock && (
                    <p className="text-destructive text-sm">
                      Jumlah melebihi stok tersedia ({availableStock}{" "}
                      {selectedProduct?.unit || ""})
                    </p>
                  )}
                </Field>
              )}
            />

            {/* Harga Satuan */}
            <Controller
              name="unitPrice"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Harga Satuan</FieldLabel>
                  <Input
                    type="number"
                    inputMode="numeric"
                    placeholder="15000"
                    disabled
                    {...field}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Total Harga (Read-only) */}
            <Field>
              <FieldLabel>Total Harga</FieldLabel>
              <div className="border-input bg-muted flex h-10 w-full rounded-md border px-3 py-2 text-sm">
                <span className="font-semibold">
                  Rp {totalPrice.toLocaleString("id-ID")}
                </span>
              </div>
            </Field>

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
              disabled={
                form.formState.isSubmitting ||
                !!isOutOfStock ||
                !!isQuantityExceedingStock
              }
              form="transaction-form"
            >
              {form.formState.isSubmitting ? "Menyimpan..." : "Simpan"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
