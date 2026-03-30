import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ isFeatured: "desc" }, { order: "asc" }],
    });
    return ok(projects);
  } catch {
    return err("Failed to fetch projects", 500);
  }
}
