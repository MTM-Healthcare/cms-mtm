import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const { id } = await params;
    const body = await req.json();
    const member = await prisma.teamMember.update({ where: { id: Number(id) }, data: body });
    return ok(member);
  } catch {
    return err("Failed to update member", 500);
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const { id } = await params;
    await prisma.teamMember.delete({ where: { id: Number(id) } });
    return ok({ deleted: true });
  } catch {
    return err("Failed to delete member", 500);
  }
}
