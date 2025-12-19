import { Main } from "~/components/layout/main";
import { StocksDialogs } from "./components/stocks-dialogs";
import StocksButtonAction from "./components/stocks-button-action";
import { getStocks } from "~/app/actions/stock-action";
import { StocksTable } from "./components/stocks-table";

const StockPage = async () => {
  const stoks = await getStocks();

  return (
    <>
      <Main>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Daftar Stok</h2>
            <p className="text-muted-foreground">
              Kelola stok produk anda disini.
            </p>
          </div>
          <StocksButtonAction />
        </div>
        <StocksTable data={stoks} />
      </Main>

      <StocksDialogs />
    </>
  );
};

export default StockPage;
