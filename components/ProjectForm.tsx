"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Project } from "@prisma/client";

export default function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter();
  const isEdit = !!project;
  const [form, setForm] = useState({
    imageUrl: project?.imageUrl ?? "", title: project?.title ?? "",
    description: project?.description ?? "", linkText: project?.linkText ?? "",
    isFeatured: project?.isFeatured ?? false, order: project?.order ?? 0,
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const value = e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.type === "number" ? Number(e.target.value) : e.target.value;
    setForm((p) => ({ ...p, [e.target.name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const url = isEdit ? `/api/admin/projects/${project!.id}` : "/api/admin/projects";
    await fetch(url, { method: isEdit ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    router.push("/dashboard/projects");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
      <div><label className="label">URL Gambar</label><input name="imageUrl" value={form.imageUrl} onChange={handleChange} className="input" required /></div>
      <div><label className="label">Judul (opsional)</label><input name="title" value={form.title} onChange={handleChange} className="input" /></div>
      <div><label className="label">Deskripsi</label><textarea name="description" value={form.description} onChange={handleChange} className="input" rows={3} required /></div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Teks Link</label><input name="linkText" value={form.linkText} onChange={handleChange} className="input" /></div>
        <div><label className="label">Urutan</label><input type="number" name="order" value={form.order} onChange={handleChange} className="input" /></div>
      </div>
      <div className="flex items-center gap-2">
        <input type="checkbox" name="isFeatured" id="isFeatured" checked={form.isFeatured} onChange={handleChange} className="rounded" />
        <label htmlFor="isFeatured" className="text-sm text-gray-700">Featured (tampil utama)</label>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="btn-primary">{loading ? "Menyimpan..." : isEdit ? "Simpan" : "Tambah"}</button>
        <button type="button" onClick={() => router.back()} className="btn-secondary">Batal</button>
      </div>
    </form>
  );
}
