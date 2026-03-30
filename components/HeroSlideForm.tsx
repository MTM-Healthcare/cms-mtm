"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HeroSlide } from "@prisma/client";

export default function HeroSlideForm({ slide }: { slide?: HeroSlide }) {
  const router = useRouter();
  const isEdit = !!slide;
  const [form, setForm] = useState({
    imageUrl: slide?.imageUrl ?? "",
    alt: slide?.alt ?? "",
    order: slide?.order ?? 0,
    isActive: slide?.isActive ?? true,
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.type === "number" ? Number(e.target.value) : e.target.value;
    setForm((p) => ({ ...p, [e.target.name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const url = isEdit ? `/api/admin/hero-slides/${slide!.id}` : "/api/admin/hero-slides";
    await fetch(url, { method: isEdit ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    router.push("/dashboard/hero-slides");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      <div><label className="label">URL Gambar</label><input name="imageUrl" value={form.imageUrl} onChange={handleChange} className="input" required /></div>
      <div><label className="label">Alt Text</label><input name="alt" value={form.alt} onChange={handleChange} className="input" required /></div>
      <div><label className="label">Urutan</label><input type="number" name="order" value={form.order} onChange={handleChange} className="input" /></div>
      <div className="flex items-center gap-2">
        <input type="checkbox" name="isActive" id="isActive" checked={form.isActive} onChange={handleChange} className="rounded" />
        <label htmlFor="isActive" className="text-sm text-gray-700">Aktif</label>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="btn-primary">{loading ? "Menyimpan..." : isEdit ? "Simpan" : "Tambah"}</button>
        <button type="button" onClick={() => router.back()} className="btn-secondary">Batal</button>
      </div>
    </form>
  );
}
