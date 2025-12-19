"use client";

import { useProductStore } from "../data/products-store";
import { Button } from "~/components/ui/button";

const ProductsButtonAction = () => {
  const { setOpen } = useProductStore();
  return <Button onClick={() => setOpen("create")}>Tambah Produk</Button>;
};

export default ProductsButtonAction;
