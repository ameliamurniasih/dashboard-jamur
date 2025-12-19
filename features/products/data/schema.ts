import { z } from "zod";

const MAX_FILE_SIZE = 2 * 1024 * 1024;

export const productSchema = z.object({
  name: z.string().min(1, "Nama produk wajib diisi"),
  price: z.string().min(1, "Harga wajib diisi"),
  stock: z.string().min(1, "Stok wajib diisi"),
  image: z
    .instanceof(File)
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "Ukuran gambar maksimal 2 MB",
    })
    .optional(),
  description: z.string().optional(),
});

export const productInputSchema = productSchema.extend({
  stock: productSchema.shape.stock
    .transform((val) => Number(val))
    .refine((val) => !isNaN(val), {
      message: "Stok harus berupa angka",
    }),
});

export type ProductFormValues = z.infer<typeof productSchema>;
