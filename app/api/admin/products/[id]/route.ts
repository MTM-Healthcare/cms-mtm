import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const { id } = await params;
    const body = await req.json();
    const product = await prisma.product.update({ where: { id: Number(id) }, data: body });
    return ok(product);
  } catch {
    return err("Failed to update product", 500);
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const { id } = await params;
    await prisma.product.delete({ where: { id: Number(id) } });
    return ok({ deleted: true });
  } catch {
    return err("Failed to delete product", 500);
  }
}
