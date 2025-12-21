import { Main } from "~/components/layout/main";
import { TransactionsDialogs } from "~/features/transactions/components/transactions-dialogs";
import TransactionsButtonAction from "~/features/transactions/components/transactions-button-action";
import { getTransactions } from "~/app/actions/transaction-action";
import { TransactionsTable } from "~/features/transactions/components/transactions-table";

const TransactionPage = async () => {
  const transactions = await getTransactions();

  return (
    <>
      <Main>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Daftar Transaksi
            </h2>
            <p className="text-muted-foreground">
              Kelola transaksi penjualan anda disini.
            </p>
          </div>
          <TransactionsButtonAction />
        </div>
        <TransactionsTable data={transactions} />
      </Main>

      <TransactionsDialogs />
    </>
  );
};

export default TransactionPage;
