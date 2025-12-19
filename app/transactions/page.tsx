"use client";

import { useEffect } from "react";
import { Main } from "~/components/layout/main";
import { usePageStore } from "~/store/page-store";

const TransactionPage = () => {
  const { setTitle } = usePageStore();

  useEffect(() => {
    setTitle("Transaksi");
  }, [setTitle]);

  return (
    <>
      <Main>Transaksi Page</Main>
    </>
  );
};

export default TransactionPage;
