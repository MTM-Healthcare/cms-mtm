import { prisma } from "@/lib/prisma";
import Link from "next/link";
import DeleteButton from "@/components/DeleteButton";

export default async function HeroSlidesPage() {
  const slides = await prisma.heroSlide.findMany({ orderBy: { order: "asc" } });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Hero Slides</h1>
        <Link href="/dashboard/hero-slides/new" className="btn-primary">+ Tambah Slide</Link>
      </div>
      <div className="grid gap-4">
        {slides.map((slide) => (
          <div key={slide.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
            <img src={slide.imageUrl} alt={slide.alt} className="w-24 h-14 object-cover rounded-lg bg-gray-100" />
            <div className="flex-1">
              <p className="font-medium text-gray-800">{slide.alt}</p>
              <p className="text-xs text-gray-400">Urutan: {slide.order}</p>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${slide.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
              {slide.isActive ? "Aktif" : "Nonaktif"}
            </span>
            <Link href={`/dashboard/hero-slides/${slide.id}`} className="text-blue-600 text-sm hover:underline">Edit</Link>
            <DeleteButton id={slide.id} endpoint="hero-slides" />
          </div>
        ))}
        {slides.length === 0 && (
          <div className="bg-white rounded-xl p-8 text-center text-gray-400 shadow-sm border border-gray-100">Belum ada slide.</div>
        )}
      </div>
    </div>
  );
}
