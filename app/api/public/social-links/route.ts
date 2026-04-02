import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET() {
  try {
    const socialLinks = await prisma.socialLink.findMany({
      orderBy: { order: "asc" },
    });
    return ok(socialLinks);
  } catch {
    return err("Failed to fetch social links", 500);
  }
}
