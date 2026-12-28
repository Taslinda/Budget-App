import "server-only";
import { getSessionToken } from "./session";

export type ApiResult<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; message: string };

type ApiOptions = {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  auth?: boolean;
};

export async function apiFetch<T>(
  path: string,
  { method = "GET", body, auth = true }: ApiOptions = {},
): Promise<ApiResult<T>> {
  const token = auth ? await getSessionToken() : undefined;

  let response: Response;
  try {
    response = await fetch(`${process.env.API_URL}${path}`, {
      method,
      cache: "no-store",
      headers: {
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    console.error("[apiFetch] request failed:", method, path, error);
    return {
      ok: false,
      status: 0,
      message: "Cannot reach the server. Please try again.",
    };
  }

  if (response.status === 204) {
    return { ok: true, status: 204, data: undefined as T };
  }

  const json = await response.json().catch(() => null);

  if (!response.ok) {
    const raw = json?.message;
    const message = Array.isArray(raw)
      ? raw.join(", ")
      : (raw ?? "Something went wrong.");
    return { ok: false, status: response.status, message };
  }

  return { ok: true, status: response.status, data: json as T };
}
