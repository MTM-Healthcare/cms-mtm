import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET() {
  try {
    const team = await prisma.teamMember.findMany({
      orderBy: [{ isHighlight: "desc" }, { createdAt: "asc" }],
    });
    return ok(team);
  } catch {
    return err("Failed to fetch team", 500);
  }
}
