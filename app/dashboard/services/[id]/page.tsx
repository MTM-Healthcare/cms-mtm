import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ServiceForm from "@/components/ServiceForm";

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [service, categories] = await Promise.all([
    prisma.healthService.findUnique({ where: { id: Number(id) } }),
    prisma.serviceCategory.findMany({ orderBy: { order: "asc" } }),
  ]);
  if (!service) notFound();
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Layanan</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <ServiceForm service={service} categories={categories} />
      </div>
    </div>
  );
}
