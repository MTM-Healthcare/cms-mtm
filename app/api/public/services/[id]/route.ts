import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const service = await prisma.healthService.findUnique({
      where: { id: Number(id) },
      include: { category: true },
    });
    if (!service) return err("Service not found", 404);
    return ok(service);
  } catch {
    return err("Failed to fetch service", 500);
  }
}
