import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET() {
  try {
    const categories = await prisma.serviceCategory.findMany({
      orderBy: { order: "asc" },
    });
    return ok(categories);
  } catch {
    return err("Failed to fetch categories", 500);
  }
}
