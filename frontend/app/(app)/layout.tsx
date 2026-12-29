import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { requireUser } from "@/lib/dal";
import NavLinks from "./nav-links";

export const instant = false;

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-burgundy-dark bg-burgundy-dark text-white">
        <div className="flex items-start justify-between px-6 py-3">
          {/* Left: App Title and Navigation */}
          <div className="flex flex-col gap-2">
            <span className="text-xl font-bold px-3 tracking-wide">
              {/* Ann&apos;s Budget App */}
              Application
            </span>
            <NavLinks />
          </div>

          {/* Right: User Profile and Sign Out */}
          <div className="flex items-center gap-4 pt-1 text-sm">
            <span className="text-white/90">{user.name}</span>

            <form action={logout}>
              <button
                type="submit"
                className="rounded-md border border-white/50 px-3 py-1.5 transition hover:bg-white hover:text-burgundy-dark"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl p-6">{children}</main>
    </div>
  );
}
