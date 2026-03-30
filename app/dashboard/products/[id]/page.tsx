import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ProductForm from "@/components/ProductForm";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id: Number(id) } });
  if (!product) notFound();
  return <div><h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Produk</h1><div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"><ProductForm product={product} /></div></div>;
}
