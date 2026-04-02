import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET() {
  try {
    const slides = await prisma.eventSlide.findMany({
      orderBy: { order: "asc" },
    });
    return ok(slides);
  } catch {
    return err("Failed to fetch event slides", 500);
  }
}
