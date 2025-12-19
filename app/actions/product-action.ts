"use server";

import { revalidatePath } from "next/cache";
import { productInputSchema } from "~/features/products/data/schema";
import { deleteImage, uploadImage } from "~/lib/storage";
import { prisma } from "~/lib/prisma";

export async function createProduct(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const unit = formData.get("unit") as string;
    const image = formData.get("image") as File | null;
    const description = formData.get("description") as string;

    // Validasi data
    const parsed = productInputSchema.safeParse({
      name,
      price: price,
      unit: unit || undefined,
      image: image && image.size > 0 ? image : undefined,
      description: description || undefined,
    });

    if (!parsed.success) {
      console.error(parsed.error.flatten());
      throw new Error("Data produk tidak valid");
    }

    const validatedData = parsed.data;

    // Upload image ke Supabase (jika ada)
    let imageUrl: string | null = null;
    if (validatedData.image) {
      imageUrl = await uploadImage(validatedData.image);
    }

    // Simpan ke database
    await prisma.product.create({
      data: {
        name: validatedData.name,
        price: validatedData.price,
        unit: validatedData.unit || null,
        image: imageUrl,
        description: validatedData.description || null,
      },
    });

    // Revalidate halaman produk
    revalidatePath("/products");

    return { success: true };
  } catch (error) {
    console.error("Create product error:", error);
    throw error;
  }
}

export async function deleteProduct(id: string) {
  try {
    const product = await prisma.product.findUnique({
      where: { id },
      select: { image: true },
    });

    if (product?.image) {
      await deleteImage(product.image);
    }

    await prisma.product.delete({
      where: { id },
    });

    revalidatePath("/products");

    return { success: true };
  } catch (error) {
    console.error("Delete product error:", error);
    throw error;
  }
}

export async function getProducts(q?: string) {
  const products = await prisma.product.findMany({
    where: q
      ? {
          name: {
            contains: q,
            mode: "insensitive",
          },
        }
      : undefined,
    include: {
      stocks: {
        select: {
          quantity: true,
        },
      },
      transactions: {
        select: {
          quantity: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  // Hitung available stock untuk setiap produk
  return products.map((product) => {
    const totalStockIn = product.stocks.reduce(
      (sum, stock) => sum + stock.quantity,
      0,
    );
    const totalStockOut = product.transactions.reduce(
      (sum, transaction) => sum + transaction.quantity,
      0,
    );
    const availableStock = totalStockIn - totalStockOut;

    return {
      ...product,
      availableStock,
    };
  });
}

export async function updateProduct(id: string, formData: FormData) {
  try {
    // 1. Extract data dari FormData
    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const unit = formData.get("unit") as string;
    const image = formData.get("image") as File | null;
    const description = formData.get("description") as string;

    // 2. Validasi data
    const parsed = productInputSchema.safeParse({
      name,
      price: price,
      unit: unit || undefined,
      image: image && image.size > 0 ? image : undefined,
      description: description || undefined,
    });

    if (!parsed.success) {
      console.error(parsed.error.flatten());
      throw new Error("Data produk tidak valid");
    }

    const validatedData = parsed.data;

    // 3. Get existing product untuk delete old image jika ada
    const existingProduct = await prisma.product.findUnique({
      where: { id },
      select: { image: true },
    });

    // 4. Upload image baru ke Supabase (jika ada)
    let imageUrl: string | null = existingProduct?.image || null;
    if (validatedData.image) {
      // Delete old image jika ada
      if (existingProduct?.image) {
        await deleteImage(existingProduct.image);
      }
      // Upload new image
      imageUrl = await uploadImage(validatedData.image);
    }

    // 5. Update database
    await prisma.product.update({
      where: { id },
      data: {
        name: validatedData.name,
        price: validatedData.price,
        unit: validatedData.unit || null,
        image: imageUrl,
        description: validatedData.description || null,
      },
    });

    // 6. Revalidate halaman produk
    revalidatePath("/products");

    return { success: true };
  } catch (error) {
    console.error("Update product error:", error);
    throw error;
  }
}
