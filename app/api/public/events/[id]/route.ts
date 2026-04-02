import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const event = await prisma.event.findUnique({
      where: { id: Number(id), status: "published" },
    });
    if (!event) return err("Event not found", 404);
    return ok(event);
  } catch {
    return err("Failed to fetch event", 500);
  }
}
