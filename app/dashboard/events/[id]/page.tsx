import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import EventForm from "@/components/EventForm";

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await prisma.event.findUnique({ where: { id: Number(id) } });
  if (!event) notFound();
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Event</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"><EventForm event={event} /></div>
    </div>
  );
}
