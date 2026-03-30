import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const { id } = await params;
    const event = await prisma.event.findUnique({ where: { id: Number(id) } });
    if (!event) return err("Not found", 404);
    return ok(event);
  } catch {
    return err("Failed to fetch event", 500);
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const { id } = await params;
    const body = await req.json();
    if (body.status === "published" && !body.publishedAt) {
      body.publishedAt = new Date().toISOString();
    }
    const event = await prisma.event.update({ where: { id: Number(id) }, data: body });
    return ok(event);
  } catch {
    return err("Failed to update event", 500);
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
    await prisma.event.delete({ where: { id: Number(id) } });
    return ok({ deleted: true });
  } catch {
    return err("Failed to delete event", 500);
  }
}
