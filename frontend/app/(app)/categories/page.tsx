import { redirect } from "next/navigation";
import { requireUser } from "@/lib/dal";
import { getCategories } from "@/lib/categories";
import CreateCategoryForm from "./create-category-form";
import CategoryRow from "./category-row";

export const instant = false;

export default async function CategoryPage() {
  await requireUser();

  const result = await getCategories();

  if (!result.ok && result.status === 401) {
    redirect("/login");
  }

  return (
    <div>
      <h1 className="text-xl font-semibold">Categories</h1>

      <p className="mt-1 text-xs text-gray-600">
        Manage your income and expense categories.
      </p>

      <div className="mt-6">
        <CreateCategoryForm />
      </div>

      <div className="mt-6">
        {!result.ok ? (
          <p role="alert" className="text-sm text-red-600">
            {result.message}
          </p>
        ) : result.data.length === 0 ? (
          <p className="text-xs text-gray-600">
            No categories yet. Create your first category above.
          </p>
        ) : (
          <ul className="space-y-3">
            {result.data.map((category) => (
              <CategoryRow key={category.id} category={category} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
