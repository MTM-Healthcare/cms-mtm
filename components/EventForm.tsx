"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Event } from "@prisma/client";

export default function EventForm({ event }: { event?: Event }) {
  const router = useRouter();
  const isEdit = !!event;
  const [form, setForm] = useState({
    title: event?.title ?? "",
    description: event?.description ?? "",
    imageUrl: event?.imageUrl ?? "",
    status: event?.status ?? "draft",
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const url = isEdit ? `/api/admin/events/${event!.id}` : "/api/admin/events";
    await fetch(url, { method: isEdit ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    router.push("/dashboard/events");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
      <div><label className="label">Judul</label><input name="title" value={form.title} onChange={handleChange} className="input" required /></div>
      <div><label className="label">Deskripsi</label><textarea name="description" value={form.description} onChange={handleChange} className="input" rows={3} required /></div>
      <div><label className="label">URL Gambar</label><input name="imageUrl" value={form.imageUrl} onChange={handleChange} className="input" required /></div>
      <div><label className="label">Status</label>
        <select name="status" value={form.status} onChange={handleChange} className="input">
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="btn-primary">{loading ? "Menyimpan..." : isEdit ? "Simpan" : "Tambah"}</button>
        <button type="button" onClick={() => router.back()} className="btn-secondary">Batal</button>
      </div>
    </form>
  );
}
