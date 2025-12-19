import { z } from "zod";

export const stockSchema = z.object({
  productId: z.string().min(1, "Produk wajib dipilih"),
  quantity: z.string().min(1, "Jumlah wajib diisi"),
  date: z.date({
    required_error: "Tanggal wajib diisi",
  }),
  isEdit: z.boolean(),
});

export const stockInputSchema = z.object({
  productId: z.string().min(1, "Produk wajib dipilih"),
  quantity: z
    .number()
    .int("Jumlah harus berupa angka bulat")
    .positive("Jumlah harus lebih dari 0"),
  date: z.date({
    required_error: "Tanggal wajib diisi",
  }),
});

export type StockFormValues = z.infer<typeof stockSchema>;
