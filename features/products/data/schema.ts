import { Product } from "@prisma/client";
import { z } from "zod";

const MAX_FILE_SIZE = 2 * 1024 * 1024;

export const productSchema = z.object({
  name: z.string().min(1, "Nama produk wajib diisi"),
  price: z.string().min(1, "Harga wajib diisi"),
  unit: z.string().optional(),
  image: z
    .instanceof(File)
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "Ukuran gambar maksimal 2 MB",
    })
    .optional(),
  description: z.string().optional(),
  isEdit: z.boolean(),
});

export const productInputSchema = z.object({
  name: z.string().min(1, "Nama produk wajib diisi"),
  price: z.string().min(1, "Harga wajib diisi"),
  unit: z.string().optional(),
  image: z
    .instanceof(File)
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "Ukuran gambar maksimal 2 MB",
    })
    .optional(),
  description: z.string().optional(),
});

export type ProductFormValues = z.infer<typeof productSchema>;

export type ProductWithStock = Product & {
  availableStock: number;
};
