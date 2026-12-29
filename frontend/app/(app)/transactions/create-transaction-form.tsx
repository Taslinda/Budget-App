"use client";

import { useActionState, useState } from "react";
import { createTransaction } from "@/app/actions/transactions";
import type { Wallet } from "@/lib/wallets";
import type { Category } from "@/lib/categories";

export default function CreateTransactionForm({
  wallets,
  categories,
}: {
  wallets: Wallet[];
  categories: Category[];
}) {
  const [state, formAction, pending] = useActionState(
    createTransaction,
    undefined,
  );

  const [amount, setAmount] = useState(state?.amount ?? "");

  const formattedAmount = amount
    ? new Intl.NumberFormat("id-ID").format(Number(amount))
    : "";

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-xl border border-gray-200 bg-white p-5"
    >
      <h2 className="text-md font-semibold text-gray-900">Add Transaction</h2>

      {state?.error && (
        <p
          role="alert"
          className="rounded-md bg-red-50 p-3 text-sm text-red-600"
        >
          {state.error}
        </p>
      )}

      <div>
        <label
          htmlFor="amount"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Amount
        </label>

        <input
          id="amount"
          type="text"
          name="amount"
          inputMode="numeric"
          required
          placeholder="Enter amount"
          value={formattedAmount}
          onChange={(e) => {
            const rawValue = e.target.value.replace(/\D/g, "");
            setAmount(rawValue);
          }}
          className="w-full rounded-md border border-gray-300 px-2 py-1 text-xs text-gray-900 placeholder:text-xs placeholder:text-gray-400"
        />
      </div>

      <div>
        <label
          htmlFor="walletId"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Wallet
        </label>

        <select
          id="walletId"
          name="walletId"
          required
          defaultValue={state?.walletId ?? ""}
          className="w-full rounded-md border border-gray-300 bg-white px-2 py-2 text-xs text-gray-900"
        >
          <option value="" disabled>
            Select wallet
          </option>
          {wallets.map((wallet) => (
            <option key={wallet.id} value={wallet.id}>
              {wallet.name}
            </option>
          ))}
        </select>

        {wallets.length === 0 && (
          <p className="mt-1 text-sm text-amber-600">
            You need to create a wallet first.
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="categoryId"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Category
        </label>

        <select
          id="categoryId"
          name="categoryId"
          required
          defaultValue={state?.categoryId ?? ""}
          className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-xs text-gray-900"
        >
          <option value="" disabled>
            Select category
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name} ({category.type})
            </option>
          ))}
        </select>

        {categories.length === 0 && (
          <p className="mt-1 text-sm text-amber-600">
            You need to create a category first.
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="date"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Date
        </label>

        <input
          id="date"
          type="date"
          name="date"
          required
          defaultValue={state?.date ?? new Date().toLocaleDateString("en-CA")}
          className="w-full rounded-md border border-gray-300 px-2 py-1 text-xs text-gray-900"
        />
      </div>

      <div>
        <label
          htmlFor="note"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Note (Optional)
        </label>

        <textarea
          id="note"
          name="note"
          maxLength={200}
          rows={3}
          placeholder="Add a note..."
          defaultValue={state?.note ?? ""}
          className="w-full rounded-md border border-gray-300 px-2 py-1 text-xs text-gray-900"
        />
      </div>

      <button
        type="submit"
        disabled={pending || wallets.length === 0 || categories.length === 0}
        className="w-full rounded-md bg-burgundy px-4 py-2 text-xs text-white hover:bg-burgundy-light"
      >
        {pending ? "Saving..." : "Add Transaction"}
      </button>
    </form>
  );
}
