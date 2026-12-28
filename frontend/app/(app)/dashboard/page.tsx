import { requireUser } from "@/lib/dal";

export const instant = false;

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <div>
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="mt-2 text-sm">
        Welcome, {user.name} ({user.email}).
      </p>
    </div>
  );
}
