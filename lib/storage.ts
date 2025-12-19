"use server";

import { supabaseServer } from "~/lib/supabase";

export async function uploadImage(file: File): Promise<string> {
  const ext = file.name.split(".").pop();
  const fileName = `${crypto.randomUUID()}.${ext}`;
  const filePath = `products/${fileName}`;

  const buffer = Buffer.from(await file.arrayBuffer());

  const { data, error } = await supabaseServer.storage
    .from("products")
    .upload(filePath, buffer, {
      contentType: file.type,
    });

  if (error) throw error;

  return supabaseServer.storage.from("products").getPublicUrl(data.path).data
    .publicUrl;
}

export async function deleteImage(imageUrl: string) {
  const path = imageUrl.split("/storage/v1/object/public/products/")[1];
  if (!path) return;

  await supabaseServer.storage.from("products").remove([path]);
}
