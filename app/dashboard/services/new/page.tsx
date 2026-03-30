import { prisma } from "@/lib/prisma";
import ServiceForm from "@/components/ServiceForm";

export default async function NewServicePage() {
  const categories = await prisma.serviceCategory.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Tambah Layanan</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <ServiceForm categories={categories} />
      </div>
    </div>
  );
}
