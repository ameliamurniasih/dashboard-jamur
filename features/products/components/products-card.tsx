"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { useProductStore } from "../data/products-store";
import { Badge } from "~/components/ui/badge";
import { ProductWithStock } from "../data/schema";

export function ProductsCard({ product }: { product: ProductWithStock }) {
  const { setOpen, setCurrentRow } = useProductStore();

  // Status stok
  const getStockStatus = (stock: number) => {
    if (stock <= 0) return { label: "Habis", variant: "destructive" as const };
    if (stock <= 10) return { label: "Menipis", variant: "warning" as const };
    return { label: "Tersedia", variant: "success" as const };
  };

  const stockStatus = getStockStatus(product.availableStock);

  return (
    <Card className="flex h-full flex-col gap-6 overflow-hidden pt-0">
      <CardHeader className="relative p-0">
        <div className="bg-muted relative aspect-video w-full">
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

          {/* STOCK BADGE */}
          <Badge
            variant={stockStatus.variant}
            className="absolute top-2 right-2"
          >
            {stockStatus.label}
          </Badge>
        </div>
      </CardHeader>

      {/* CONTENT */}
      <CardContent className="flex-1 space-y-4">
        <div>
          <h3 className="line-clamp-1 leading-tight font-semibold text-lg">
            {product.name}
          </h3>

          {product.description && (
            <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">
              {product.description}
            </p>
          )}
        </div>

        {/* PRICE */}
        <div className="flex items-end justify-between">
          <div className="text-primary text-base font-bold">
            Rp {parseInt(product.price, 10).toLocaleString("id-ID")}
            {product.unit && (
              <span className="text-muted-foreground ml-1 text-xs font-normal">
                /{product.unit}
              </span>
            )}
          </div>

          {/* STOCK NUMBER */}
          <div className="text-sm">{product.availableStock}</div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => {
            setCurrentRow(product);
            setOpen("update");
          }}
        >
          Edit
        </Button>

        <Button
          onClick={() => {
            setCurrentRow(product);
            setOpen("delete");
          }}
          variant="destructive"
          size="sm"
          className="flex-1"
        >
          Hapus
        </Button>
      </CardFooter>
    </Card>
  );
}
