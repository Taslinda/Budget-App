"use client";

import { useActionState } from "react";
import { deleteWallet, updateWallet } from "@/app/actions/wallets";
import type { Wallet } from "@/lib/wallets";

export default function WalletRow({ wallet }: { wallet: Wallet }) {
  const [updateState, updateAction, updating] = useActionState(
    updateWallet,
    undefined,
  );
  const [deleteState, deleteAction, deleting] = useActionState(
    deleteWallet,
    undefined,
  );

  const error = updateState?.error ?? deleteState?.error;

  return (
    <li className="rounded-lg border border-gray-200 p-3">
      <div className="flex flex-wrap items-center gap-3">
        <form action={updateAction} className="flex flex-1 items-center gap-2">
          <input type="hidden" name="id" value={wallet.id} />
          <input
            type="text"
            name="name"
            required
            maxLength={50}
            aria-label="Wallet name"
            defaultValue={updateState?.name ?? wallet.name}
            className="min-w-40 flex-1 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-gray-900"
          />
          <button
            type="submit"
            disabled={updating}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm disabled:opacity-60"
          >
            {updating ? "Saving..." : "Save"}
          </button>
        </form>

        <form action={deleteAction}>
          <input type="hidden" name="id" value={wallet.id} />
          <button
            type="submit"
            disabled={deleting}
            className="rounded-md border border-red-300 px-3 py-1.5 text-sm text-red-600 disabled:opacity-60"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </form>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </li>
  );
}
