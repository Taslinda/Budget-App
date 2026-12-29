"use client";

import { useActionState, useState } from "react";
import {
  updateTransaction,
  deleteTransaction,
} from "@/app/actions/transactions";
import type { Transaction } from "@/lib/transactions";
import type { Wallet } from "@/lib/wallets";
import type { Category } from "@/lib/categories";
import { Pencil, Trash2 } from "lucide-react";

export default function TransactionRow({
  transaction,
  wallets,
  categories,
}: {
  transaction: Transaction;
  wallets: Wallet[];
  categories: Category[];
}) {
  const [editing, setEditing] = useState(false);

  const [updateState, updateAction, updatePending] = useActionState(
    updateTransaction,
    undefined,
  );

  const [deleteState, deleteAction, deletePending] = useActionState(
    deleteTransaction,
    undefined,
  );

  const [amount, setAmount] = useState(transaction.amount);

  const formattedAmount = amount
    ? new Intl.NumberFormat("id-ID").format(Number(amount))
    : "";

  if (editing) {
    return (
      <tr>
        <td colSpan={5} className="p-4">
          <form action={updateAction} className="space-y-3">
            <input type="hidden" name="id" value={transaction.id} />
            {updateState?.error && (
              <p className="text-sm text-red-600">{updateState.error}</p>
            )}

            <div>
              <label htmlFor={`amount-${transaction.id}`}>Amount</label>
              <input
                type="text"
                id={`amount-${transaction.id}`}
                inputMode="numeric"
                name="amount"
                required
                value={formattedAmount}
                onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
                className="w-full rounded-md border px-3 py-2"
              />
            </div>

            <div>
              <label htmlFor={`wallet-${transaction.id}`}>Wallet</label>
              <select
                name="walletId"
                id={`wallet-${transaction.id}`}
                required
                defaultValue={transaction.walletId}
                className="w-full rounded-md border px-3 py-2"
              >
                {wallets.map((wallet) => (
                  <option value={wallet.id} key={wallet.id}>
                    {wallet.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`category-${transaction.id}`}>Category</label>
              <select
                name="categoryId"
                id="{`category-${transaction.id}`}"
                required
                defaultValue={transaction.categoryId}
                className="w-full rounded-md border px-3 py-2"
              >
                {categories.map((category) => (
                  <option value={category.id} key={category.id}>
                    {category.name} ({category.type})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`date-${transaction.id}`}>Date</label>
              <input
                type="date"
                id={`date-${transaction.id}`}
                name="date"
                required
                defaultValue={transaction.date.slice(0, 10)}
                className="w-full rounded-md border px-3 py-2"
              />
            </div>

            <div>
              <label htmlFor={`note-${transaction.id}`}>Note</label>
              <textarea
                name="note"
                id={`note-${transaction.id}`}
                maxLength={200}
                defaultValue={transaction.note ?? ""}
                className="w-full rounded-md border px-3 py-2"
              ></textarea>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={updatePending}
                className="rounded-md bg-gray-900 px-4 py-2 text-white disabled:opacity-60"
              >
                {updatePending ? "Saving..." : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-md border px-4 py-2"
              >
                Cancel
              </button>
            </div>
          </form>
        </td>
      </tr>
    );
  }

  return (
    <tr>
      <td className="whitespace-nowrap px-4 py-3">
        {new Date(transaction.date).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          timeZone: "UTC",
        })}
      </td>
      <td className="px-4 py-3">
        <div className="font-medium">{transaction.category.name}</div>
        <span className="text-xs text-gray-500">{transaction.type}</span>
      </td>
      <td className="px-4 py-3">{transaction.wallet.name}</td>
      <td className="max-w-48 truncate px-4 py-3 text-gray-500">
        {transaction.note || "-"}
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-right"></td>

      <td className="whitespace-nowrap px-4 py-3 text-right">
        <div
          className={`font-semibold ${
            transaction.type === "INCOME" ? "text-green-600" : "text-red-600"
          }`}
        >
          {transaction.type === "INCOME" ? "+" : "-"}
          {`Rp ${Number(transaction.amount).toLocaleString("id-ID", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
            useGrouping: true,
          })}`}
        </div>

        <div className="mt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              setAmount(transaction.amount);
              setEditing(true);
            }}
            title="Edit transaction"
            aria-label="Edit transaction"
            className="text-xs font-medium text-blue-600 hover:underline"
          >
            <Pencil size={13} />
          </button>
          <form action={deleteAction}>
            <input type="hidden" name="id" value={transaction.id} />
            <button
              type="submit"
              disabled={deletePending}
              title="Delete transaction"
              aria-label="Delete transaction"
              className="text-xs font-medium text-red-600 hover:underline disabled:opacity-60"
            >
              <Trash2 size={13} />
            </button>
          </form>
        </div>
        {deleteState?.error && (
          <p className="mt-1 text-xs text-red-600">{deleteState.error}</p>
        )}
      </td>
    </tr>
  );
}
