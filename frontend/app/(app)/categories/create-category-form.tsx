"use client";

import { useActionState } from "react";
import { CreateCategory } from "@/app/actions/categories";

export default function CreateCategoryForm() {
  const [state, formAction, pending] = useActionState(
    CreateCategory,
    undefined,
  );

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-3">
      <div className="min-w-56 flex-1">
        <label htmlFor="category-name" className="sr-only">
          Category Name
        </label>

        <input
          type="text"
          name="name"
          id="category-name"
          required
          placeholder="e.g. Food, Salary, Transportation"
          defaultValue={state?.name}
          className="w-full rounded-md border border-gray-300 bg-white px-2 py-2 text-xs text-gray-900"
        />
      </div>

      <div>
        <label htmlFor="category-type" className="sr-only">
          Category Type
        </label>
        <select
          name="type"
          id="category-type"
          required
          defaultValue={state?.type ?? "EXPENSE"}
          className="rounded-md border border-gray-300 bg-white px-2 py-2 text-xs text-gray-900"
        >
          <option value="EXPENSE">Expense</option>
          <option value="INCOME">Income</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-blue-600 px-4 py-2 text-xs font-medium text-white disabled::opacity-60"
      >
        {pending ? "Adding..." : "Add category"}
      </button>

      {state?.error && (
        <p role="alert" className="w-full text-xs text-red-600">
          {state.error}
        </p>
      )}
    </form>
  );
}
