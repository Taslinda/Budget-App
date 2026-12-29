"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menus = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Wallets", href: "/wallets" },
  { name: "Categories", href: "/categories" },
  { name: "Transactions", href: "/transactions" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-1">
      {menus.map((menu) => {
        const isActive =
          pathname === menu.href || pathname.startsWith(`${menu.href}/`);

        return (
          <Link
            key={menu.href}
            href={menu.href}
            className={`rounded-md px-3 py-2 text-sm transition ${
              isActive
                ? "bg-white/20 text-white font-semibold"
                : "text-white/80 hover:bg-white/15 hover:text-white"
            }`}
          >
            {menu.name}
          </Link>
        );
      })}
    </nav>
  );
}
