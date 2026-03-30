import { prisma } from "@/lib/prisma";
import Link from "next/link";
import DeleteButton from "@/components/DeleteButton";

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: [{ isFeatured: "desc" }, { order: "asc" }] });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Proyek</h1>
        <Link href="/dashboard/projects/new" className="btn-primary">+ Tambah Proyek</Link>
      </div>
      <div className="grid gap-4">
        {projects.map((p) => (
          <div key={p.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
            <img src={p.imageUrl} alt={p.title ?? ""} className="w-20 h-14 object-cover rounded-lg bg-gray-100" />
            <div className="flex-1">
              <p className="font-medium text-gray-800">{p.title ?? "(Tanpa judul)"}</p>
              <p className="text-xs text-gray-400 line-clamp-1">{p.description}</p>
            </div>
            {p.isFeatured && <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">Featured</span>}
            <Link href={`/dashboard/projects/${p.id}`} className="text-blue-600 text-sm hover:underline">Edit</Link>
            <DeleteButton id={p.id} endpoint="projects" />
          </div>
        ))}
        {projects.length === 0 && <div className="bg-white rounded-xl p-8 text-center text-gray-400 shadow-sm border border-gray-100">Belum ada proyek.</div>}
      </div>
    </div>
  );
}
