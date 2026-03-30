"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@prisma/client";

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const isEdit = !!product;
  const [form, setForm] = useState({
    name: product?.name ?? "", category: product?.category ?? "",
    description: product?.description ?? "", imageUrl: product?.imageUrl ?? "",
    price: product?.price ?? "", isActive: product?.isActive ?? true,
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const value = e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value;
    setForm((p) => ({ ...p, [e.target.name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const url = isEdit ? `/api/admin/products/${product!.id}` : "/api/admin/products";
    await fetch(url, { method: isEdit ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    router.push("/dashboard/products");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Nama Produk</label><input name="name" value={form.name} onChange={handleChange} className="input" required /></div>
        <div><label className="label">Kategori</label><input name="category" value={form.category} onChange={handleChange} className="input" required /></div>
      </div>
      <div><label className="label">Deskripsi</label><textarea name="description" value={form.description} onChange={handleChange} className="input" rows={3} required /></div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">URL Gambar</label><input name="imageUrl" value={form.imageUrl} onChange={handleChange} className="input" required /></div>
        <div><label className="label">Harga</label><input name="price" value={form.price} onChange={handleChange} className="input" required /></div>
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
