import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET() {
  try {
    const [stats, partners] = await Promise.all([
      prisma.aboutStat.findMany({ orderBy: { order: "asc" } }),
      prisma.partner.findMany({ orderBy: { order: "asc" } }),
    ]);
    return ok({ stats, partners });
  } catch {
    return err("Failed to fetch about data", 500);
  }
}
