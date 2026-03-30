import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ProjectForm from "@/components/ProjectForm";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id: Number(id) } });
  if (!project) notFound();
  return <div><h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Proyek</h1><div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"><ProjectForm project={project} /></div></div>;
}
