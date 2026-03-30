"use client";

import { useState, useEffect } from "react";

type Member = { id: number; name: string; description1: string; description2: string; imageUrl: string; isHighlight: boolean };
const empty = { name: "", description1: "", description2: "", imageUrl: "", isHighlight: false };

export default function TeamPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/team");
    const data = await res.json();
    setMembers(data.data ?? []);
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const url = editId ? `/api/admin/team/${editId}` : "/api/admin/team";
    await fetch(url, { method: editId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setEditId(null); setForm(empty);
    await load();
    setLoading(false);
  }

  async function handleDelete(id: number) {
    if (!confirm("Hapus anggota tim ini?")) return;
    await fetch(`/api/admin/team/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Tim</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-700 mb-4">{editId ? "Edit" : "Tambah"} Anggota</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div><label className="label">Nama</label><input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="input" required /></div>
            <div><label className="label">Deskripsi 1</label><textarea value={form.description1} onChange={(e) => setForm((p) => ({ ...p, description1: e.target.value }))} className="input" rows={2} /></div>
            <div><label className="label">Deskripsi 2</label><textarea value={form.description2} onChange={(e) => setForm((p) => ({ ...p, description2: e.target.value }))} className="input" rows={2} /></div>
            <div><label className="label">URL Foto</label><input value={form.imageUrl} onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))} className="input" required /></div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="isHighlight" checked={form.isHighlight} onChange={(e) => setForm((p) => ({ ...p, isHighlight: e.target.checked }))} className="rounded" />
              <label htmlFor="isHighlight" className="text-sm text-gray-700">Highlight (dokter utama)</label>
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={loading} className="btn-primary">{loading ? "..." : editId ? "Simpan" : "Tambah"}</button>
              {editId && <button type="button" onClick={() => { setEditId(null); setForm(empty); }} className="btn-secondary">Batal</button>}
            </div>
          </form>
        </div>
        <div className="space-y-3">
          {members.map((m) => (
            <div key={m.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
              <img src={m.imageUrl} alt={m.name} className="w-12 h-12 object-cover rounded-full bg-gray-100" />
              <div className="flex-1">
                <p className="font-medium text-gray-800 text-sm">{m.name}</p>
                {m.isHighlight && <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full">Highlight</span>}
              </div>
              <button onClick={() => { setEditId(m.id); setForm({ name: m.name, description1: m.description1, description2: m.description2, imageUrl: m.imageUrl, isHighlight: m.isHighlight }); }} className="text-blue-600 text-xs hover:underline">Edit</button>
              <button onClick={() => handleDelete(m.id)} className="text-red-500 text-xs hover:underline">Hapus</button>
            </div>
          ))}
          {members.length === 0 && <div className="bg-white rounded-xl p-8 text-center text-gray-400 shadow-sm border border-gray-100">Belum ada anggota tim.</div>}
        </div>
      </div>
    </div>
  );
}
