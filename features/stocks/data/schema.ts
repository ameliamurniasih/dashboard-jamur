import { z } from "zod";

export const stockSchema = z.object({
  productId: z.string().min(1, "Produk wajib dipilih"),
  quantity: z.string().min(1, "Jumlah wajib diisi"),
  date: z.union([z.date(), z.string()]).pipe(z.coerce.date()),
  isEdit: z.boolean(),
});

export const stockInputSchema = z.object({
  productId: z.string().min(1, "Produk wajib dipilih"),
  quantity: z
    .number()
    .int("Jumlah harus berupa angka bulat")
    .positive("Jumlah harus lebih dari 0"),
  date: z.date(),
});

export type StockFormValues = z.infer<typeof stockSchema>;
