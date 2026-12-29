"use client";

import { useActionState } from "react";
import { deleteCategory, updateCategory } from "@/app/actions/categories";
import type { Category } from "@/lib/categories";

export default function CategoryRow({ category }: { category: Category }) {
  const [updateState, updateAction, updating] = useActionState(
    updateCategory,
    undefined,
  );

  const [deleteState, deleteAction, deleting] = useActionState(
    deleteCategory,
    undefined,
  );

  const error = updateState?.error ?? deleteState?.error;

  return (
    <li className="rounded-lg border border-gray-200 p-3">
      <div className="flex flex-wrap items-center gap-3">
        <form
          action={updateAction}
          className="flex flex-1 flex-wrap items-center gap-2"
        >
          <input type="hidden" name="id" value={category.id} />

          <input
            type="text"
            name="name"
            required
            maxLength={50}
            aria-label="Category name"
            defaultValue={updateState?.name ?? category.name}
            className="min-w-40 flex-1 rounded-md border border-gray-300 bg-white px-2 py-2 text-xs text-gray-900"
          />

          <select
            name="type"
            aria-label="Category type"
            defaultValue={updateState?.type ?? category.type}
            className="rounded-md border border-gray-300 bg-white px-2 py-2 text-xs text-gray-900"
          >
            <option value="EXPENSE">Expense</option>
            <option value="INCOME">Income</option>
          </select>

          <button
            type="submit"
            disabled={updating}
            className="rounded-md border border-gray-300 px-2 py-2 text-xs text-sm disabled:opacity-60"
          >
            {updating ? "Saving..." : "Save"}
          </button>
        </form>

        <form action={deleteAction}>
          <input type="hidden" name="id" value={category.id} />

          <button
            type="submit"
            disabled={deleting}
            className="rounded-md border border-red-300 px-2 py-2 text-xs text-sm text-red-600 disabled:opacity-60"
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
