import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET() {
  try {
    const services = await prisma.healthService.findMany({
      where: { isActive: true },
      include: { category: true },
      orderBy: { createdAt: "desc" },
    });
    return ok(services);
  } catch {
    return err("Failed to fetch services", 500);
  }
}
