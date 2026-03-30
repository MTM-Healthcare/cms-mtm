"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type FAQ = { id: number; question: string; answer: string; category: string; order: number; isActive: boolean };

export default function FAQPage() {
  const router = useRouter();
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [form, setForm] = useState({ question: "", answer: "", category: "general", order: 0, isActive: true });
  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/faq");
    const data = await res.json();
    setFaqs(data.data ?? []);
  }

  useEffect(() => { load(); }, []);

  function startEdit(faq: FAQ) {
    setEditId(faq.id);
    setForm({ question: faq.question, answer: faq.answer, category: faq.category, order: faq.order, isActive: faq.isActive });
  }

  function resetForm() { setEditId(null); setForm({ question: "", answer: "", category: "general", order: 0, isActive: true }); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const url = editId ? `/api/admin/faq/${editId}` : "/api/admin/faq";
    await fetch(url, { method: editId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    resetForm();
    await load();
    setLoading(false);
  }

  async function handleDelete(id: number) {
    if (!confirm("Hapus FAQ ini?")) return;
    await fetch(`/api/admin/faq/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">FAQ</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-700 mb-4">{editId ? "Edit FAQ" : "Tambah FAQ"}</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div><label className="label">Pertanyaan</label><input value={form.question} onChange={(e) => setForm((p) => ({ ...p, question: e.target.value }))} className="input" required /></div>
            <div><label className="label">Jawaban</label><textarea value={form.answer} onChange={(e) => setForm((p) => ({ ...p, answer: e.target.value }))} className="input" rows={4} required /></div>
            <div><label className="label">Kategori</label>
              <select value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))} className="input">
                <option value="general">General</option>
                <option value="contact">Contact</option>
                <option value="company">Company</option>
                <option value="health-service">Health Service</option>
              </select>
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={loading} className="btn-primary">{loading ? "..." : editId ? "Simpan" : "Tambah"}</button>
              {editId && <button type="button" onClick={resetForm} className="btn-secondary">Batal</button>}
            </div>
          </form>
        </div>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <div key={faq.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{faq.category}</span>
                <div className="flex gap-2 text-xs">
                  <button onClick={() => startEdit(faq)} className="text-blue-600 hover:underline">Edit</button>
                  <button onClick={() => handleDelete(faq.id)} className="text-red-500 hover:underline">Hapus</button>
                </div>
              </div>
              <p className="font-medium text-sm text-gray-800">{faq.question}</p>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">{faq.answer}</p>
            </div>
          ))}
          {faqs.length === 0 && <div className="bg-white rounded-xl p-8 text-center text-gray-400 shadow-sm border border-gray-100">Belum ada FAQ.</div>}
        </div>
      </div>
    </div>
  );
}
