import "server-only";
import { apiFetch } from "./api";

export type CategoryType = "INCOME" | "EXPENSE";

export type Category = {
  id: string;
  name: string;
  type: "INCOME" | "EXPENSE";
};

export function getCategories(type?: CategoryType) {
  const query = type ? `?type=${type}` : "";

  return apiFetch<Category[]>(`/categories${query}`);
}
