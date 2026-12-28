"use client";

import { useActionState } from "react";
import { createWallet } from "@/app/actions/wallets";

export default function CreateWalletForm() {
  const [state, formAction, pending] = useActionState(createWallet, undefined);

  return (
    <form action="formAction" className="flex flex-wrap items-start gap-3">
      <div className="min-w-56 flex-1">
        <label htmlFor="wallet-name" className="sr-only">
          Wallet name
        </label>
        <input
          type="text"
          name="name"
          id="wallet-name"
          required
          maxLength={50}
          placeholder="e.g. Cash, Bank BCA"
          defaultValue={state?.name}
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900"
        />
        {state?.error && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {state.error}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white disabled:opacity-60"
      >
        {pending ? "Adding..." : "Add wallet"}
      </button>
    </form>
  );
}
