import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET() {
  try {
    const achievements = await prisma.achievement.findMany({
      orderBy: { order: "asc" },
    });
    return ok(achievements);
  } catch {
    return err("Failed to fetch achievements", 500);
  }
}
