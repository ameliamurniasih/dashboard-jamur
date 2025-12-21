"use server";

import { revalidatePath } from "next/cache";
import { transactionInputSchema } from "~/features/transactions/data/schema";
import { prisma } from "~/lib/prisma";
import { FlattenedTransaction } from "~/features/transactions/data/schema";

export async function createTransaction(formData: FormData) {
  try {
    const productId = formData.get("productId") as string;
    const quantity = formData.get("quantity") as string;
    const unitPrice = formData.get("unitPrice") as string;
    const date = formData.get("date") as string;

    const quantityNum = Number(quantity);
    const unitPriceNum = Number(unitPrice);
    const totalPrice = quantityNum * unitPriceNum;

    // Validasi data
    const parsed = transactionInputSchema.safeParse({
      productId,
      quantity: quantityNum,
      unitPrice: unitPriceNum,
      totalPrice,
      date: new Date(date),
    });

    if (!parsed.success) {
      console.error(parsed.error.flatten());
      throw new Error("Data transaksi tidak valid");
    }

    const validatedData = parsed.data;

    // Cek stok tersedia
    const stockCheck = await prisma.stock.aggregate({
      where: { productId },
      _sum: { quantity: true },
    });

    const transactionCheck = await prisma.transaction.aggregate({
      where: { productId },
      _sum: { quantity: true },
    });

    const availableStock =
      (stockCheck._sum.quantity || 0) - (transactionCheck._sum.quantity || 0);

    if (availableStock < validatedData.quantity) {
      throw new Error(`Stok tidak mencukupi. Stok tersedia: ${availableStock}`);
    }

    // Simpan ke database
    await prisma.transaction.create({
      data: {
        productId: validatedData.productId,
        quantity: validatedData.quantity,
        unitPrice: validatedData.unitPrice,
        totalPrice: validatedData.totalPrice,
        date: validatedData.date,
      },
    });

    // Revalidate
    revalidatePath("/transactions");
    revalidatePath("/products");

    return { success: true };
  } catch (error) {
    console.error("Create transaction error:", error);
    throw error;
  }
}

export async function updateTransaction(id: string, formData: FormData) {
  try {
    const productId = formData.get("productId") as string;
    const quantity = formData.get("quantity") as string;
    const unitPrice = formData.get("unitPrice") as string;
    const date = formData.get("date") as string;

    const quantityNum = Number(quantity);
    const unitPriceNum = Number(unitPrice);
    const totalPrice = quantityNum * unitPriceNum;

    // Validasi data
    const parsed = transactionInputSchema.safeParse({
      productId,
      quantity: quantityNum,
      unitPrice: unitPriceNum,
      totalPrice,
      date: new Date(date),
    });

    if (!parsed.success) {
      console.error(parsed.error.flatten());
      throw new Error("Data transaksi tidak valid");
    }

    const validatedData = parsed.data;

    // Get existing transaction
    const existingTransaction = await prisma.transaction.findUnique({
      where: { id },
      select: { quantity: true, productId: true },
    });

    if (!existingTransaction) {
      throw new Error("Transaksi tidak ditemukan");
    }

    // Cek stok tersedia (kembalikan stok dari transaksi lama)
    const stockCheck = await prisma.stock.aggregate({
      where: { productId },
      _sum: { quantity: true },
    });

    const transactionCheck = await prisma.transaction.aggregate({
      where: {
        productId,
        id: { not: id }, // Exclude current transaction
      },
      _sum: { quantity: true },
    });

    const availableStock =
      (stockCheck._sum.quantity || 0) - (transactionCheck._sum.quantity || 0);

    if (availableStock < validatedData.quantity) {
      throw new Error(`Stok tidak mencukupi. Stok tersedia: ${availableStock}`);
    }

    // Update database
    await prisma.transaction.update({
      where: { id },
      data: {
        productId: validatedData.productId,
        quantity: validatedData.quantity,
        unitPrice: validatedData.unitPrice,
        totalPrice: validatedData.totalPrice,
        date: validatedData.date,
      },
    });

    // Revalidate
    revalidatePath("/transactions");
    revalidatePath("/products");

    return { success: true };
  } catch (error) {
    console.error("Update transaction error:", error);
    throw error;
  }
}

export async function deleteTransaction(id: string) {
  try {
    await prisma.transaction.delete({
      where: { id },
    });

    revalidatePath("/transactions");
    revalidatePath("/products");

    return { success: true };
  } catch (error) {
    console.error("Delete transaction error:", error);
    throw error;
  }
}

// ✅ Update getTransactions untuk return flattened data
export async function getTransactions(
  q?: string,
): Promise<FlattenedTransaction[]> {
  const transactions = await prisma.transaction.findMany({
    where: q
      ? {
          product: {
            name: {
              contains: q,
              mode: "insensitive",
            },
          },
        }
      : undefined,
    include: {
      product: {
        select: {
          name: true,
          unit: true,
        },
      },
    },
    orderBy: { date: "desc" },
  });

  // ✅ Flatten the data structure
  return transactions.map((transaction) => ({
    id: transaction.id,
    productId: transaction.productId,
    productName: transaction.product.name,
    productUnit: transaction.product.unit,
    quantity: transaction.quantity,
    unitPrice: transaction.unitPrice,
    totalPrice: transaction.totalPrice,
    date: transaction.date,
    createdAt: transaction.createdAt,
    updatedAt: transaction.updatedAt,
  }));
}

export async function getTransactionById(id: string) {
  return prisma.transaction.findUnique({
    where: { id },
    include: {
      product: true,
    },
  });
}

// Helper function to get available stock for a product
export async function getAvailableStock(productId: string) {
  const stockCheck = await prisma.stock.aggregate({
    where: { productId },
    _sum: { quantity: true },
  });

  const transactionCheck = await prisma.transaction.aggregate({
    where: { productId },
    _sum: { quantity: true },
  });

  return (
    (stockCheck._sum.quantity || 0) - (transactionCheck._sum.quantity || 0)
  );
}
