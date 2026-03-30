"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/blog-posts", label: "Blog & Artikel" },
  { href: "/dashboard/events", label: "Events" },
  { href: "/dashboard/services", label: "Layanan Kesehatan" },
  { href: "/dashboard/service-categories", label: "Kategori Layanan" },
  { href: "/dashboard/hero-slides", label: "Hero Slides" },
  { href: "/dashboard/achievements", label: "Pencapaian" },
  { href: "/dashboard/products", label: "Produk" },
  { href: "/dashboard/projects", label: "Proyek" },
  { href: "/dashboard/faq", label: "FAQ" },
  { href: "/dashboard/team", label: "Tim" },
  { href: "/dashboard/site-config", label: "Konfigurasi Situs" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <p className="font-bold text-gray-800 text-sm">Apotek MTM</p>
        <p className="text-xs text-gray-400">CMS Admin</p>
      </div>

      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-3 py-2 rounded-lg text-sm transition ${
                isActive
                  ? "bg-red-50 text-red-700 font-medium"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-gray-200">
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="w-full text-left px-3 py-2 text-sm text-gray-500 hover:text-red-600 rounded-lg hover:bg-red-50 transition"
        >
          Keluar
        </button>
      </div>
    </aside>
  );
}
