"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";

type CategoryType = "INCOME" | "EXPENSE";

type CategoryFormState =
  | {
      error?: string;
      name?: string;
      type?: CategoryType;
    }
  | undefined;

function isCategoryType(value: string): value is CategoryType {
  return value === "INCOME" || value === "EXPENSE";
}

export async function CreateCategory(
  _prev: CategoryFormState,
  formData: FormData,
): Promise<CategoryFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const type = String(formData.get("type") ?? "");

  if (!name) {
    return { error: "Category name is required.", name, type: "EXPENSE" };
  }

  if (!isCategoryType(type)) {
    return { error: "Please select a valid category type.", name };
  }

  const result = await apiFetch("/categories", {
    method: "POST",
    body: { name, type },
  });

  if (!result.ok) {
    if (result.status === 401) redirect("/login");
    return { error: result.message, name, type };
  }

  revalidatePath("/categories");
  return undefined;
}

export async function updateCategory(
  _prev: CategoryFormState,
  formData: FormData,
): Promise<CategoryFormState> {
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const type = String(formData.get("type") ?? "");

  if (!name) {
    return { error: "Category name is required.", name };
  }

  if (!isCategoryType(type)) {
    return { error: "Please select a valid category type.", name };
  }

  if (!id) {
    return { error: "Category ID is missing", name, type };
  }

  const result = await apiFetch(`/categories/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: { name, type },
  });

  if (!result.ok) {
    if (result.status === 401) redirect("/login");
    return { error: result.message, name, type };
  }

  revalidatePath("/categories");
  return undefined;
}

export async function deleteCategory(
  _prev: CategoryFormState,
  formData: FormData,
): Promise<CategoryFormState> {
  const id = String(formData.get("id") ?? "");

  if (!id) {
    return { error: "Category ID is missing" };
  }

  const result = await apiFetch(`/categories/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  if (!result.ok) {
    if (result.status === 401) redirect("/login");
    return { error: result.message };
  }

  revalidatePath("/categories");
  return undefined;
}
