import "server-only";
import { apiFetch } from "./api";

export type Wallet = {
  id: string;
  name: string;
};

export function getWallets() {
  return apiFetch<Wallet[]>("/wallets");
}
