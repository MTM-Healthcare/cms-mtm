"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BlogPost } from "@prisma/client";

type Props = {
  post?: BlogPost;
};

export default function BlogPostForm({ post }: Props) {
  const router = useRouter();
  const isEdit = !!post;

  const [form, setForm] = useState({
    title: post?.title ?? "",
    description: post?.description ?? "",
    content: post?.content ?? "",
    category: post?.category ?? "",
    imageUrl: post?.imageUrl ?? "",
    status: post?.status ?? "draft",
  });

  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const url = isEdit
      ? `/api/admin/blog-posts/${post!.id}`
      : "/api/admin/blog-posts";
    const method = isEdit ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    router.push("/dashboard/blog-posts");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
      <div>
        <label className="label">Judul</label>
        <input name="title" value={form.title} onChange={handleChange} className="input" required />
      </div>
      <div>
        <label className="label">Deskripsi Singkat</label>
        <textarea name="description" value={form.description} onChange={handleChange} className="input" rows={2} required />
      </div>
      <div>
        <label className="label">Konten</label>
        <textarea name="content" value={form.content} onChange={handleChange} className="input" rows={8} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Kategori</label>
          <input name="category" value={form.category} onChange={handleChange} className="input" required />
        </div>
        <div>
          <label className="label">Status</label>
          <select name="status" value={form.status} onChange={handleChange} className="input">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
      </div>
      <div>
        <label className="label">URL Gambar</label>
        <input name="imageUrl" value={form.imageUrl} onChange={handleChange} className="input" required />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Tambah Artikel"}
        </button>
        <button type="button" onClick={() => router.back()} className="btn-secondary">
          Batal
        </button>
      </div>
    </form>
  );
}
