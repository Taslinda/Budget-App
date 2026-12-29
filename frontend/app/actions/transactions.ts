"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";

type TransactionFormState =
  | {
      error?: string;
      amount?: string;
      walletId?: string;
      categoryId?: string;
      date?: string;
      note?: string;
    }
  | undefined;

function isValidDate(value: string) {
  return !Number.isNaN(Date.parse(value));
}

function isValidAmount(value: string) {
  const amount = Number(value);

  return (
    Number.isFinite(amount) &&
    amount > 0 &&
    amount <= 999999999999 &&
    /^\d+(\.\d{1,2})?$/.test(value)
  );
}

export async function createTransaction(
  _prev: TransactionFormState,
  formData: FormData,
): Promise<TransactionFormState> {
  // const amount = String(formData.get("amount") ?? "").trim();
  const amount = String(formData.get("amount") ?? "")
    .replace(/\./g, "")
    .trim();
  const walletId = String(formData.get("walletId") ?? "");
  const categoryId = String(formData.get("categoryId") ?? "");
  const date = String(formData.get("date") ?? "");
  const note = String(formData.get("note") ?? "").trim();

  if (!isValidAmount(amount)) {
    return {
      error: "Please enter a valid amount (maximum 2 decimal places).",
      amount,
      walletId,
      categoryId,
      date,
      note,
    };
  }

  if (!walletId || !categoryId) {
    return {
      error: "Please select a wallet and category.",
      amount,
      walletId,
      categoryId,
      date,
      note,
    };
  }

  if (!date || !isValidDate(date)) {
    return {
      error: "Please select a valid date.",
      amount,
      walletId,
      categoryId,
      date,
      note,
    };
  }

  if (note.length > 200) {
    return {
      error: "Note must be at most 200 characters.",
      amount,
      walletId,
      categoryId,
      date,
      note,
    };
  }

  const result = await apiFetch("/transactions", {
    method: "POST",
    body: {
      amount: Number(amount),
      walletId,
      categoryId,
      date: new Date(`${date}T12:00:00`).toISOString(),
      note,
    },
  });

  if (!result.ok) {
    if (result.status === 401) redirect("/login");

    return {
      error: result.message,
      amount,
      walletId,
      categoryId,
      date,
      note,
    };
  }

  revalidatePath("/transactions");
  revalidatePath("/dashboard");

  return undefined;
}

export async function updateTransaction(
  _prev: TransactionFormState,
  formData: FormData,
): Promise<TransactionFormState> {
  const id = String(formData.get("id") ?? "");
  // const amount = String(formData.get("amount") ?? "").trim();
  const amount = String(formData.get("amount") ?? "")
    .replace(/\./g, "")
    .trim();
  const walletId = String(formData.get("walletId") ?? "");
  const categoryId = String(formData.get("categoryId") ?? "");
  const date = String(formData.get("date") ?? "");
  const note = String(formData.get("note") ?? "").trim();

  if (!id) {
    return { error: "Transaction ID is missing." };
  }

  if (!isValidAmount(amount)) {
    return {
      error: "Please enter a valid amount.",
      amount,
      walletId,
      categoryId,
      date,
      note,
    };
  }

  if (!walletId || !categoryId) {
    return {
      error: "Please select a wallet and category.",
      amount,
      walletId,
      categoryId,
      date,
      note,
    };
  }

  if (!date || !isValidDate(date)) {
    return {
      error: "Please select a valid date.",
      amount,
      walletId,
      categoryId,
      date,
      note,
    };
  }

  if (note.length > 200) {
    return {
      error: "Note must be at most 200 characters.",
      amount,
      walletId,
      categoryId,
      date,
      note,
    };
  }

  const result = await apiFetch(`/transactions/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: {
      amount: Number(amount),
      walletId,
      categoryId,
      date: new Date(`${date}T12:00:00`).toISOString(),
      note,
    },
  });

  if (!result.ok) {
    if (result.status === 401) redirect("/login");

    return {
      error: result.message,
      amount,
      walletId,
      categoryId,
      date,
      note,
    };
  }

  revalidatePath("/transactions");
  revalidatePath("/dashboard");

  return undefined;
}

export async function deleteTransaction(
  _prev: TransactionFormState,
  formData: FormData,
): Promise<TransactionFormState> {
  const id = String(formData.get("id") ?? "");

  if (!id) {
    return { error: "Transaction ID is missing." };
  }

  const result = await apiFetch(`/transactions/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  if (!result.ok) {
    if (result.status === 401) redirect("/login");

    return { error: result.message };
  }

  revalidatePath("/transactions");
  revalidatePath("/dashboard");

  return undefined;
}
