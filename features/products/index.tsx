import { getProducts } from "~/app/actions/product-action";
import { ProductsGrid } from "./components/products-grid";
import { Main } from "~/components/layout/main";
import ProductsButtonAction from "./components/products-button-action";
import { ProductsDialogs } from "./components/products-dialogs";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <>
      <Main>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Daftar Produk</h2>
            <p className="text-muted-foreground">Kelola produk anda disini.</p>
          </div>
          <ProductsButtonAction />
        </div>
        <ProductsGrid products={products} />
      </Main>
      <ProductsDialogs />
    </>
  );
}
