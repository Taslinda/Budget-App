"use server";

import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { deleteSessionToken, setSessionToken } from "@/lib/session";

type FormState = { error?: string; name?: string; email?: string } | undefined;

export async function login(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email and password are required.", email };
  }

  const result = await apiFetch<{ accessToken: string }>("/auth/login", {
    method: "POST",
    body: { email, password },
    auth: false,
  });

  if (!result.ok) {
    return { error: result.message, email };
  }

  await setSessionToken(result.data.accessToken);
  redirect("/dashboard");
}

export async function register(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!name || !email || !password) {
    return { error: "All fields are required.", name, email };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters.", name, email };
  }

  const created = await apiFetch("/auth/register", {
    method: "POST",
    body: { name, email, password },
    auth: false,
  });
  if (!created.ok) {
    return { error: created.message, name, email };
  }

  const session = await apiFetch<{ accessToken: string }>("/auth/login", {
    method: "POST",
    body: { email, password },
    auth: false,
  });
  if (!session.ok) {
    redirect("/login");
  }

  await setSessionToken(session.data.accessToken);
  redirect("/dashboard");
}

export async function logout() {
  await deleteSessionToken();
  redirect("/login");
}
