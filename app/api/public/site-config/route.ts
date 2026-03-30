import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET() {
  try {
    const config = await prisma.siteConfig.findUnique({ where: { id: 1 } });
    if (!config) return err("Site config not found", 404);
    return ok(config);
  } catch {
    return err("Failed to fetch site config", 500);
  }
}
