"use client";

import { useState, useEffect } from "react";

type Config = {
  name: string; description: string; url: string; ogImage: string;
  twitterUrl: string; facebookUrl: string; phone: string; email: string;
  address: string; mapLink: string; workingHours: string;
};

const empty: Config = { name: "", description: "", url: "", ogImage: "", twitterUrl: "", facebookUrl: "", phone: "", email: "", address: "", mapLink: "", workingHours: "" };

export default function SiteConfigPage() {
  const [form, setForm] = useState<Config>(empty);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/site-config").then((r) => r.json()).then((d) => { if (d.data) setForm({ ...empty, ...d.data }); });
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/admin/site-config", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    setLoading(false);
  }

  const fields: { name: keyof Config; label: string }[] = [
    { name: "name", label: "Nama Situs" },
    { name: "description", label: "Deskripsi" },
    { name: "url", label: "URL Situs" },
    { name: "ogImage", label: "OG Image URL" },
    { name: "phone", label: "Nomor Telepon" },
    { name: "email", label: "Email" },
    { name: "address", label: "Alamat" },
    { name: "mapLink", label: "Link Google Maps" },
    { name: "workingHours", label: "Jam Operasional" },
    { name: "twitterUrl", label: "Twitter URL" },
    { name: "facebookUrl", label: "Facebook URL" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Konfigurasi Situs</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((f) => (
            <div key={f.name}>
              <label className="label">{f.label}</label>
              <input name={f.name} value={form[f.name]} onChange={handleChange} className="input" />
            </div>
          ))}
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Menyimpan..." : saved ? "Tersimpan!" : "Simpan Konfigurasi"}
          </button>
        </form>
      </div>
    </div>
  );
}
