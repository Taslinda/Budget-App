import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { getWallets } from "@/lib/wallets";
import { getCategories } from "@/lib/categories";
import { getTransactions } from "@/lib/transactions";
import CreateTransactionForm from "./create-transaction-form";
import TransactionRow from "./transaction-row";

export const instant = false;

export default async function TransactionsPage() {
  await requireUser();

  const [walletsResult, categoriesResult, transactionsResult] =
    await Promise.all([
      getWallets(),
      getCategories(),
      getTransactions({ page: 1, limit: 20 }),
    ]);

  if (
    walletsResult.status === 401 ||
    categoriesResult.status === 401 ||
    transactionsResult.status === 401
  ) {
    redirect("/login");
  }

  if (!walletsResult.ok || !categoriesResult.ok || !transactionsResult.ok) {
    throw new Error("Failed to load transaction data.");
  }

  const wallets = walletsResult.data;
  const categories = categoriesResult.data;
  const transactions = transactionsResult.data.data;
  const meta = transactionsResult.data.meta;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Transactions</h1>
        <p className="mt-1 text-xs text-gray-500">
          Track your income and expenses.
        </p>
      </div>

      <CreateTransactionForm wallets={wallets} categories={categories} />

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-md font-semibold text-gray-900">
            Transaction History
          </h2>

          <span className="text-sm text-gray-500">
            {meta.total} transactions
          </span>
        </div>

        {transactions.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center">
            <p className="font-medium text-gray-700">No transactions yet</p>
            <p className="mt-1 text-sm text-gray-500">
              Add your first transaction using the form above.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Wallet</th>
                  <th className="px-4 py-3">Note</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {transactions.map((transaction) => (
                  <TransactionRow
                    key={transaction.id}
                    transaction={transaction}
                    wallets={wallets}
                    categories={categories}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
