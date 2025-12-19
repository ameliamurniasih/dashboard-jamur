"use server";

import { revalidatePath } from "next/cache";
import { stockInputSchema } from "~/features/stocks/data/schema";
import { prisma } from "~/lib/prisma";

export async function createStock(formData: FormData) {
  try {
    const productId = formData.get("productId") as string;
    const quantity = formData.get("quantity") as string;
    const date = formData.get("date") as string;

    // Validasi data
    const parsed = stockInputSchema.safeParse({
      productId,
      quantity: Number(quantity),
      date: new Date(date),
    });

    if (!parsed.success) {
      console.error(parsed.error.flatten());
      throw new Error("Data stok tidak valid");
    }

    const validatedData = parsed.data;

    // Simpan ke database
    await prisma.stock.create({
      data: {
        productId: validatedData.productId,
        quantity: validatedData.quantity,
        date: validatedData.date,
      },
    });

    // Revalidate halaman stok
    revalidatePath("/stocks");
    revalidatePath("/products");

    return { success: true };
  } catch (error) {
    console.error("Create stock error:", error);
    throw error;
  }
}

export async function updateStock(id: string, formData: FormData) {
  try {
    const productId = formData.get("productId") as string;
    const quantity = formData.get("quantity") as string;
    const date = formData.get("date") as string;

    // Validasi data
    const parsed = stockInputSchema.safeParse({
      productId,
      quantity: Number(quantity),
      date: new Date(date),
    });

    if (!parsed.success) {
      console.error(parsed.error.flatten());
      throw new Error("Data stok tidak valid");
    }

    const validatedData = parsed.data;

    // Update database
    await prisma.stock.update({
      where: { id },
      data: {
        productId: validatedData.productId,
        quantity: validatedData.quantity,
        date: validatedData.date,
      },
    });

    // Revalidate halaman stok
    revalidatePath("/stocks");
    revalidatePath("/products");

    return { success: true };
  } catch (error) {
    console.error("Update stock error:", error);
    throw error;
  }
}

export async function deleteStock(id: string) {
  try {
    await prisma.stock.delete({
      where: { id },
    });

    revalidatePath("/stocks");
    revalidatePath("/products");

    return { success: true };
  } catch (error) {
    console.error("Delete stock error:", error);
    throw error;
  }
}

export async function getStocks(q?: string) {
  return prisma.stock.findMany({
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
      product: true,
    },
    orderBy: { date: "desc" },
  });
}

export async function getStockById(id: string) {
  return prisma.stock.findUnique({
    where: { id },
    include: {
      product: true,
    },
  });
}
