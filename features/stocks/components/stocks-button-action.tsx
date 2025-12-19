"use client";

import { useStockStore } from "../data/stock-store";
import { Button } from "~/components/ui/button";

const StocksButtonAction = () => {
  const { setOpen } = useStockStore();
  return <Button onClick={() => setOpen("create")}>Tambah Stok</Button>;
};

export default StocksButtonAction;