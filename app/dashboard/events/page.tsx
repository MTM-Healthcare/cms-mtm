import { prisma } from "@/lib/prisma";
import Link from "next/link";
import DeleteButton from "@/components/DeleteButton";

export default async function EventsPage() {
  const events = await prisma.event.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Events</h1>
        <Link href="/dashboard/events/new" className="btn-primary">
          + Tambah Event
        </Link>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr>
              <th className="text-left px-4 py-3">Judul</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Tanggal</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {events.map((event) => (
              <tr key={event.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-800">{event.title}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${event.status === "published" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {event.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-400">{new Date(event.createdAt).toLocaleDateString("id-ID")}</td>
                <td className="px-4 py-3 flex gap-2 justify-end">
                  <Link href={`/dashboard/events/${event.id}`} className="text-blue-600 hover:underline">Edit</Link>
                  <DeleteButton id={event.id} endpoint="events" />
                </td>
              </tr>
            ))}
            {events.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-400">Belum ada event.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
