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
import { ProductFormValues, productSchema } from "../data/schema";
import { createProduct, updateProduct } from "~/app/actions/product-action";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "~/components/ui/field";
import { Textarea } from "~/components/ui/textarea";
import { toast } from "sonner";
import { SelectDropdown } from "~/components/select-dropdown";
import { ImageUpload } from "~/components/image-upload";

const UNIT_OPTIONS = [
  { label: "Kilogram (kg)", value: "kg" },
  { label: "Gram (g)", value: "g" },
  { label: "Pieces (pcs)", value: "pcs" },
  { label: "Box", value: "box" },
  { label: "Pack", value: "pack" },
  { label: "Liter (L)", value: "L" },
  { label: "Mililiter (mL)", value: "mL" },
  { label: "Meter (m)", value: "m" },
];

type ProductActionDialogProps = {
  currentProduct?: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ProductsActionDialog({
  currentProduct,
  open,
  onOpenChange,
}: ProductActionDialogProps) {
  const isEdit = !!currentProduct;

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: isEdit
      ? {
          name: currentProduct.name,
          price: currentProduct.price,
          unit: currentProduct.unit ?? "",
          image: undefined,
          description: currentProduct.description ?? "",
          isEdit: true,
        }
      : {
          name: "",
          price: "",
          unit: "",
          image: undefined,
          description: "",
          isEdit: false,
        },
  });

  const onSubmit = async (values: ProductFormValues) => {
    try {
      const formData = new FormData();

      formData.append("name", values.name);
      formData.append("price", values.price);
      formData.append("unit", values.unit ?? "");
      formData.append("description", values.description ?? "");

      if (values.image instanceof File) {
        formData.append("image", values.image);
      }

      if (isEdit && currentProduct) {
        await updateProduct(currentProduct.id, formData);
      } else {
        await createProduct(formData);
      }

      toast.success("Produk berhasil disimpan.");
      form.reset();
      onOpenChange(false);
    } catch (error) {
      console.error("Error saving product:", error);
      toast.error("Gagal menyimpan produk. Silakan coba lagi.");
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
            {isEdit ? "Ubah Produk" : "Tambah Produk Baru"}
          </DialogTitle>
          <DialogDescription>
            {isEdit ? "Ubah produk disini. " : "Buat produk baru di sini. "}
            Klik simpan jika sudah selesai.
          </DialogDescription>
        </DialogHeader>
        <form
          id="product-form"
          onSubmit={form.handleSubmit(onSubmit)}
          className="h-105 w-[calc(100%+0.75rem)] space-y-2 overflow-y-auto py-1 pe-3"
        >
          <FieldGroup className="gap-4">
            {/* Nama */}
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Nama Produk</FieldLabel>
                  <Input {...field} placeholder="Jamur Tiram" />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Harga */}
            <Controller
              name="price"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Harga</FieldLabel>
                  <Input
                    type="text"
                    inputMode="numeric"
                    placeholder="15000"
                    {...field}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Unit */}
            <Controller
              name="unit"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Satuan</FieldLabel>
                  <SelectDropdown
                    value={field.value}
                    onValueChange={field.onChange}
                    items={UNIT_OPTIONS}
                    placeholder="Pilih satuan"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Image */}
            <Controller
              name="image"
              control={form.control}
              render={({
                field: { value, onChange, ...field },
                fieldState,
              }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Foto Produk</FieldLabel>
                  <ImageUpload
                    value={value}
                    onChange={onChange}
                    previewUrl={isEdit ? currentProduct.image : null}
                    accept="image/png,image/jpeg,image/jpg"
                    maxSize={2 * 1024 * 1024}
                    {...field}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Deskripsi */}
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Deskripsi (opsional)</FieldLabel>
                  <Textarea
                    {...field}
                    value={field.value ?? ""}
                    rows={4}
                    className="min-h-32 resize-none"
                    placeholder="Deskripsi produk"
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
              form="product-form"
            >
              {form.formState.isSubmitting ? "Menyimpan..." : "Simpan"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
