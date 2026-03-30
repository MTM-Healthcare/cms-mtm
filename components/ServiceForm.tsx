"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HealthService, ServiceCategory } from "@prisma/client";

type Props = { service?: HealthService; categories: ServiceCategory[] };

export default function ServiceForm({ service, categories }: Props) {
  const router = useRouter();
  const isEdit = !!service;
  const [form, setForm] = useState({
    title: service?.title ?? "",
    description: service?.description ?? "",
    price: service?.price ?? "",
    orders: service?.orders ?? "",
    duration: service?.duration ?? "",
    categoryId: service?.categoryId ? String(service.categoryId) : "",
    isActive: service?.isActive ?? true,
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const value = e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value;
    setForm((p) => ({ ...p, [e.target.name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const payload = { ...form, categoryId: form.categoryId ? Number(form.categoryId) : null };
    const url = isEdit ? `/api/admin/services/${service!.id}` : "/api/admin/services";
    await fetch(url, { method: isEdit ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    router.push("/dashboard/services");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
      <div><label className="label">Nama Layanan</label><input name="title" value={form.title} onChange={handleChange} className="input" required /></div>
      <div><label className="label">Deskripsi</label><textarea name="description" value={form.description} onChange={handleChange} className="input" rows={3} required /></div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Harga</label><input name="price" value={form.price} onChange={handleChange} className="input" placeholder="Rp 100.000" required /></div>
        <div><label className="label">Jumlah Pemesanan</label><input name="orders" value={form.orders} onChange={handleChange} className="input" placeholder="420+ pemesanan" /></div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Durasi</label><input name="duration" value={form.duration} onChange={handleChange} className="input" placeholder="15-30 menit" /></div>
        <div><label className="label">Kategori</label>
          <select name="categoryId" value={form.categoryId} onChange={handleChange} className="input">
            <option value="">Pilih Kategori</option>
            {categories.map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}
          </select>
        </div>
      </div>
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
