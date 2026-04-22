"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SideNav() {
  const pathname = usePathname();

  return (
    <nav>
      <ul>
        <li>
          <Link
            href="/dashboard"
            className={pathname === "/dashboard" ? "font-bold text-blue-500" : ""}
          >
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            href="/dashboard/invoice"
            className={pathname === "/dashboard/invoice" ? "font-bold text-blue-500" : ""}
          >
            Invoices
          </Link>
        </li>

        <li>
          <Link
            href="/dashboard/customers"
            className={pathname === "/dashboard/customers" ? "font-bold text-blue-500" : ""}
          >
            Customers
          </Link>
        </li>
      </ul>
    </nav>
  );
}