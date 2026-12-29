"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";

type WalletFormState = { error?: string; name?: string } | undefined;

export async function createWallet(
  _prev: WalletFormState,
  formData: FormData,
): Promise<WalletFormState> {
  const name = String(formData.get("name") ?? "").trim();

  if (!name) {
    return { error: "Name is required." };
  }

  if (name.length > 50) {
    return { error: "Name must be at most 50 characters.", name };
  }

  const result = await apiFetch("/wallets", {
    method: "POST",
    body: { name },
  });
  if (!result.ok) {
    if (result.status === 401) redirect("/login");
    return { error: result.message, name };
  }

  revalidatePath("/wallets");
  return undefined;
}

export async function updateWallet(
  _prev: WalletFormState,
  formData: FormData,
): Promise<WalletFormState> {
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();

  if (!name) {
    return { error: "Name is required.", name };
  }
  if (name.length > 50) {
    return { error: "Name must be at most 50 characters.", name };
  }

  const result = await apiFetch(`/wallets/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: { name },
  });
  if (!result.ok) {
    if (result.status === 401) redirect("/login");
    return { error: result.message, name };
  }

  revalidatePath("/wallets");
  return undefined;
}

export async function deleteWallet(
  _prev: WalletFormState,
  formData: FormData,
): Promise<WalletFormState> {
  const id = String(formData.get("id") ?? "");

  const result = await apiFetch(`/wallets/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  if (!result.ok) {
    if (result.status === 401) redirect("/login");
    return { error: result.message };
  }

  revalidatePath("/wallets");
  return undefined;
}
