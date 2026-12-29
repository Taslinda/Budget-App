"use client";

import { useActionState } from "react";
import { deleteWallet, updateWallet } from "@/app/actions/wallets";
import type { Wallet } from "@/lib/wallets";
import { Pencil, Trash2 } from "lucide-react";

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
            className="w-full rounded-md border border-dusty-rose bg-white px-3 py-2 text-sm text-dark-plum placeholder:text-gray-400 focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
          />
          <button
            type="submit"
            disabled={updating}
            className="rounded-md border border-gray-300 px-2 py-2 text-xs disabled:opacity-60 hover:bg-amber-200"
          >
            <Pencil size={13} />
          </button>
        </form>

        <form action={deleteAction}>
          <input type="hidden" name="id" value={wallet.id} />
          <button
            type="submit"
            disabled={deleting}
            className="rounded-md border border-red-300 px-2 py-2 text-xs text-red-600 disabled:opacity-60 hover:bg-rose-200"
          >
            <Trash2 size={13} />
          </button>
        </form>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}
    </li>
  );
}
