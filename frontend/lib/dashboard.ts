import "server-only";
import { apiFetch } from "./api";
import type { Transaction } from "./transactions";

export type DashboardSummary = {
  totalIncome: number;
  totalExpense: number;
  totalBalance: number;
  totalTransactions: number;
  totalWallets: number;
  incomeThisMonth: number;
  incomeLastMonth: number;
  expenseThisMonth: number;
  expenseLastMonth: number;
  recentTransactions: Transaction[];
};

export function getDashboardSummary() {
  return apiFetch<DashboardSummary>("/transactions/summary");
}
