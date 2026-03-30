"use client";

import { useState, useEffect } from "react";

type Achievement = { id: number; imageUrl: string; text: string; order: number };

export default function AchievementsPage() {
  const [items, setItems] = useState<Achievement[]>([]);
  const [form, setForm] = useState({ imageUrl: "", text: "", order: 0 });
  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/achievements");
    const data = await res.json();
    setItems(data.data ?? []);
  }

  useEffect(() => { load(); }, []);

  function startEdit(item: Achievement) {
    setEditId(item.id);
    setForm({ imageUrl: item.imageUrl, text: item.text, order: item.order });
  }

  function resetForm() { setEditId(null); setForm({ imageUrl: "", text: "", order: 0 }); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const url = editId ? `/api/admin/achievements/${editId}` : "/api/admin/achievements";
    await fetch(url, { method: editId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    resetForm();
    await load();
    setLoading(false);
  }

  async function handleDelete(id: number) {
    if (!confirm("Hapus pencapaian ini?")) return;
    await fetch(`/api/admin/achievements/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Pencapaian</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-700 mb-4">{editId ? "Edit" : "Tambah"} Pencapaian</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div><label className="label">URL Gambar</label><input value={form.imageUrl} onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))} className="input" required /></div>
            <div><label className="label">Keterangan</label><input value={form.text} onChange={(e) => setForm((p) => ({ ...p, text: e.target.value }))} className="input" required /></div>
            <div><label className="label">Urutan</label><input type="number" value={form.order} onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) }))} className="input" /></div>
            <div className="flex gap-3">
              <button type="submit" disabled={loading} className="btn-primary">{loading ? "..." : editId ? "Simpan" : "Tambah"}</button>
              {editId && <button type="button" onClick={resetForm} className="btn-secondary">Batal</button>}
            </div>
          </form>
        </div>
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
              <img src={item.imageUrl} alt={item.text} className="w-16 h-12 object-cover rounded bg-gray-100" />
              <div className="flex-1 text-sm text-gray-700">{item.text}</div>
              <div className="flex gap-2 text-xs">
                <button onClick={() => startEdit(item)} className="text-blue-600 hover:underline">Edit</button>
                <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:underline">Hapus</button>
              </div>
            </div>
          ))}
          {items.length === 0 && <div className="bg-white rounded-xl p-8 text-center text-gray-400 shadow-sm border border-gray-100">Belum ada pencapaian.</div>}
        </div>
      </div>
    </div>
  );
}
