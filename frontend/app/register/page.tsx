import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/dal";
import RegisterForm from "./register-form";

export const instant = false;

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-xl border border-gray-300 p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Create account</h1>
        <p className="mt-1 mb-6 text-sm text-gray-600">
          Start tracking your budget.
        </p>
        <RegisterForm />
      </div>
    </main>
  );
}
