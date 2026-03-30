"use client";

import { useState, useEffect } from "react";

type Category = { id: number; name: string; iconPath: string; order: number };
const empty = { name: "", iconPath: "", order: 0 };

export default function ServiceCategoriesPage() {
  const [cats, setCats] = useState<Category[]>([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/service-categories");
    const data = await res.json();
    setCats(data.data ?? []);
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const url = editId ? `/api/admin/service-categories/${editId}` : "/api/admin/service-categories";
    await fetch(url, { method: editId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setEditId(null); setForm(empty);
    await load();
    setLoading(false);
  }

  async function handleDelete(id: number) {
    if (!confirm("Hapus kategori ini?")) return;
    await fetch(`/api/admin/service-categories/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Kategori Layanan</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-700 mb-4">{editId ? "Edit" : "Tambah"} Kategori</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div><label className="label">Nama</label><input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="input" required /></div>
            <div><label className="label">Path Ikon</label><input value={form.iconPath} onChange={(e) => setForm((p) => ({ ...p, iconPath: e.target.value }))} className="input" placeholder="/icons/health.svg" required /></div>
            <div><label className="label">Urutan</label><input type="number" value={form.order} onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) }))} className="input" /></div>
            <div className="flex gap-3">
              <button type="submit" disabled={loading} className="btn-primary">{loading ? "..." : editId ? "Simpan" : "Tambah"}</button>
              {editId && <button type="button" onClick={() => { setEditId(null); setForm(empty); }} className="btn-secondary">Batal</button>}
            </div>
          </form>
        </div>
        <div className="space-y-3">
          {cats.map((c) => (
            <div key={c.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="flex-1">
                <p className="font-medium text-gray-800 text-sm">{c.name}</p>
                <p className="text-xs text-gray-400">{c.iconPath}</p>
              </div>
              <button onClick={() => { setEditId(c.id); setForm({ name: c.name, iconPath: c.iconPath, order: c.order }); }} className="text-blue-600 text-xs hover:underline">Edit</button>
              <button onClick={() => handleDelete(c.id)} className="text-red-500 text-xs hover:underline">Hapus</button>
            </div>
          ))}
          {cats.length === 0 && <div className="bg-white rounded-xl p-8 text-center text-gray-400 shadow-sm border border-gray-100">Belum ada kategori.</div>}
        </div>
      </div>
    </div>
  );
}
