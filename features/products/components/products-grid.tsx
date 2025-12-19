import { ProductsCard } from "./products-card";
import { ProductWithStock } from "../data/schema";

export function ProductsGrid({ products }: { products: ProductWithStock[] }) {
  if (!products.length) {
    return (
      <div className="text-muted-foreground text-center text-sm">
        Belum ada produk
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductsCard key={product.id} product={product} />
      ))}
    </div>
  );
}
