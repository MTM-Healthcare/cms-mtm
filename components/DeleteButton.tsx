"use client";

import { useRouter } from "next/navigation";

export default function DeleteButton({
  id,
  endpoint,
}: {
  id: number;
  endpoint: string;
}) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Yakin ingin menghapus?")) return;
    await fetch(`/api/admin/${endpoint}/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <button onClick={handleDelete} className="text-red-500 hover:underline">
      Hapus
    </button>
  );
}
