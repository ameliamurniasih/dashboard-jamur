// schema.ts
import { z } from "zod";

// Schema untuk form validation
export const transactionSchema = z.object({
  productId: z.string().min(1, "Produk wajib dipilih"),
  quantity: z.string().min(1, "Jumlah wajib diisi"),
  unitPrice: z.string().min(1, "Harga satuan wajib diisi"),
  date: z.union([z.date(), z.string()]).pipe(z.coerce.date()),
  isEdit: z.boolean(),
});

export const transactionInputSchema = z.object({
  productId: z.string().min(1, "Produk wajib dipilih"),
  quantity: z
    .number()
    .int("Jumlah harus berupa angka bulat")
    .positive("Jumlah harus lebih dari 0"),
  unitPrice: z
    .number()
    .int("Harga satuan harus berupa angka bulat")
    .positive("Harga satuan harus lebih dari 0"),
  totalPrice: z.number().int().positive(),
  date: z.date(),
});

export type FlattenedTransaction = {
  id: string;
  productId: string;
  productName: string;
  productUnit: string | null;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
};

export type TransactionFormValues = z.infer<typeof transactionSchema>;
