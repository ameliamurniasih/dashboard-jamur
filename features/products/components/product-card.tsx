"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { deleteProduct } from "~/app/actions/product-action";
import { Product } from "~/lib/generated/prisma";

export function ProductCard({ product }: { product: Product }) {
  const handleDeleteProduct = async (productId: Product["id"]) => {
    await deleteProduct(productId);
  };

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div className="bg-muted relative aspect-square w-full overflow-hidden rounded-t-lg">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="text-muted-foreground flex h-full items-center justify-center text-sm">
              No Image
            </div>
          )}
        </div>
      </CardHeader>

      {/* CONTENT */}
      <CardContent className="flex-1 space-y-2">
        <h3 className="line-clamp-1 leading-tight font-semibold">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-muted-foreground line-clamp-2 text-sm">
            {product.description}
          </p>
        )}

        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">
            Rp {parseInt(product.price, 10).toLocaleString("id-ID")}
          </span>
          <span className="text-muted-foreground">Stok: {product.stock}</span>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-2">
        <Button variant="outline" size="sm" className="w-full">
          Edit
        </Button>

        <Button
          type="submit"
          onClick={() => handleDeleteProduct(product.id)}
          variant="destructive"
          size="sm"
          className="w-full"
        >
          Hapus
        </Button>
      </CardFooter>
    </Card>
  );
}
