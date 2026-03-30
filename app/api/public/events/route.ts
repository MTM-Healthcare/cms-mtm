import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET() {
  try {
    const events = await prisma.event.findMany({
      where: { status: "published" },
      orderBy: { publishedAt: "desc" },
    });
    return ok(events);
  } catch {
    return err("Failed to fetch events", 500);
  }
}
