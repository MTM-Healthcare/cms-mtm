import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function DashboardPage() {
  const [posts, events, services, products] = await Promise.all([
    prisma.blogPost.count(),
    prisma.event.count(),
    prisma.healthService.count(),
    prisma.product.count(),
  ]);

  const stats = [
    { label: "Blog & Artikel", count: posts, href: "/dashboard/blog-posts" },
    { label: "Events", count: events, href: "/dashboard/events" },
    { label: "Layanan Kesehatan", count: services, href: "/dashboard/services" },
    { label: "Produk", count: products, href: "/dashboard/products" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition"
          >
            <p className="text-3xl font-bold text-red-600">{s.count}</p>
            <p className="text-sm text-gray-500 mt-1">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-semibold text-gray-700 mb-4">Menu Cepat</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { href: "/dashboard/blog-posts/new", label: "+ Artikel Baru" },
            { href: "/dashboard/events/new", label: "+ Event Baru" },
            { href: "/dashboard/services/new", label: "+ Layanan Baru" },
            { href: "/dashboard/hero-slides/new", label: "+ Hero Slide Baru" },
            { href: "/dashboard/products/new", label: "+ Produk Baru" },
            { href: "/dashboard/site-config", label: "Konfigurasi Situs" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-center bg-gray-50 hover:bg-red-50 hover:text-red-700 text-gray-600 px-4 py-3 rounded-lg transition border border-gray-100"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
