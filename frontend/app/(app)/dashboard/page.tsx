import { redirect } from "next/navigation";
import { requireUser } from "@/lib/dal";
import { getDashboardSummary } from "@/lib/dashboard";
import { Wallet, TrendingUp, TrendingDown, Receipt } from "lucide-react";

export const instant = false;

function formatRupiah(amount: number) {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export default async function DashboardPage() {
  const user = await requireUser();

  const result = await getDashboardSummary();

  if (!result.ok) {
    if (result.status === 401) redirect("/login");
    throw new Error(result.message);
  }

  const summary = result.data;

  function calculateChange(current: number, previous: number) {
    if (previous === 0) {
      return current > 0 ? null : 0;
    }

    return ((current - previous) / previous) * 100;
  }

  const incomeChange = calculateChange(
    summary.incomeThisMonth,
    summary.incomeLastMonth,
  );

  const expenseChange = calculateChange(
    summary.expenseThisMonth,
    summary.expenseLastMonth,
  );

  const cards = [
    {
      title: "Total Income",
      value: summary.incomeThisMonth,
      icon: TrendingUp,
      iconColor: "text-green-600",
      iconBg: "bg-green-50",
      percentage: incomeChange,
      percentageColor: "text-green-600",
      percentageBg: "bg-green-50",
      comparison: "vs last month",
    },
    {
      title: "Total Expense",
      value: summary.expenseThisMonth,
      icon: TrendingDown,
      iconColor: "text-red-500",
      iconBg: "bg-red-50",
      percentage: expenseChange,
      percentageColor: "text-red-600",
      percentageBg: "bg-red-50",
      comparison: "vs last month",
    },
    {
      title: "Total Balance",
      value: summary.totalBalance,
      icon: Wallet,
      iconColor: "text-burgundy",
      iconBg: "bg-dusty-rose",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-dark-plum">Dashboard</h1>
        <p className="mt-2 text-sm text-gray-500">Welcome back, {user.name}!</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border border-border bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">
                  {card.title}
                </p>

                <div className={`rounded-lg p-2 ${card.iconBg}`}>
                  <Icon size={22} className={card.iconColor} />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-dark-plum">
                  {formatRupiah(card.value)}
                </h2>

                {card.percentage !== undefined && (
                  <div className="text-right">
                    {card.percentage === null ? (
                      <span className="text-xs text-gray-400">
                        No previous month data
                      </span>
                    ) : (
                      <>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            card.title === "Total Income"
                              ? card.percentage >= 0
                                ? "bg-green-50 text-green-600"
                                : "bg-red-50 text-red-600"
                              : card.percentage <= 0
                                ? "bg-green-50 text-green-600"
                                : "bg-red-50 text-red-600"
                          }`}
                        >
                          {card.percentage > 0 ? "+" : ""}
                          {card.percentage.toFixed(1)}%
                        </span>
                        <p className="mt-1 text-xs text-gray-400">
                          {card.comparison}
                        </p>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">Total Wallets</p>
            <div className="rounded-lg bg-dusty-rose p-2">
              <Wallet size={22} className="text-burgundy" />
            </div>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-dark-plum">
            {summary.totalWallets}
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              Total Transactions
            </p>
            <div className="rounded-lg bg-dusty-rose p-2">
              <Receipt size={22} className="text-burgundy" />
            </div>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-dark-plum">
            {summary.totalTransactions}
          </h2>
        </div>
      </div>

      <section className="rounded-xl border border-border bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-dark-plum">
          Recent Transactions
        </h2>

        {summary.recentTransactions.length === 0 ? (
          <p className="text-sm text-gray-500">No transactions yet.</p>
        ) : (
          <div className="space-y-3">
            {summary.recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between border-b border-border pb-3 last:border-0"
              >
                <div>
                  <p className="font-medium text-dark-plum">
                    {transaction.category.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {transaction.wallet.name} · {transaction.note || "-"}
                  </p>
                </div>

                <p
                  className={`text-sm font-semibold ${
                    transaction.type === "INCOME"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {transaction.type === "INCOME" ? "+" : "-"}
                  {formatRupiah(Number(transaction.amount))}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
