"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";

export function MyLinks() {
  const pathname = usePathname();

  return (
    <nav>
      <ul>
        <li>
          <Link className={`link ${pathname === "/" ? "active" : ""}`} href="/">
            Home
          </Link>
        </li>
        <li>
          <Link
            className={`link ${pathname === "/dashboard" ? "active" : ""}`}
            href="/dashboard"
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            className={`link ${pathname === "/blog" ? "active" : ""}`}
            href="/blog"
          >
            Blog
          </Link>
        </li>
        <li>
          <Link
            className={`link ${pathname === "/products" ? "active" : ""}`}
            href="/products"
          >
            Products
          </Link>
        </li>
      </ul>
    </nav>
  );
}
