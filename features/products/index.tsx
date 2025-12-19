import { getProducts } from "~/app/actions/product-action";
import { ProductFormDialog } from "./components/product-form";
import { ProductGrid } from "./components/product-grid";
import { Main } from "~/components/layout/main";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <Main>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Daftar Produk</h2>
          <p className="text-muted-foreground">Kelola produk anda disini.</p>
        </div>
        <ProductFormDialog />
      </div>
      <ProductGrid products={products} />
    </Main>
  );
}
