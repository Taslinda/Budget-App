import "server-only";
import { apiFetch } from "./api";

export type TransactionType = "INCOME" | "EXPENSE";

export type Transaction = {
  id: string;
  amount: string;
  type: TransactionType;
  note: string | null;
  date: string;
  walletId: string;
  categoryId: string;
  wallet: {
    id: string;
    name: string;
  };
  category: {
    id: string;
    name: string;
    type: TransactionType;
  };
  createdAt: string;
};

export type TransactionListResponse = {
  data: Transaction[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type TransactionFilters = {
  month?: string;
  walletId?: string;
  categoryId?: string;
  type?: TransactionType;
  page?: number;
  limit?: number;
};

export function getTransactions(filters: TransactionFilters = {}) {
  const params = new URLSearchParams();

  if (filters.month) params.set("month", filters.month);
  if (filters.walletId) params.set("walletId", filters.walletId);
  if (filters.categoryId) params.set("categoryId", filters.categoryId);
  if (filters.type) params.set("type", filters.type);
  if (filters.page) params.set("page", String(filters.page));
  if (filters.limit) params.set("limit", String(filters.limit));

  const query = params.toString();

  return apiFetch<TransactionListResponse>(
    `/transactions${query ? `?${query}` : ""}`,
  );
}
