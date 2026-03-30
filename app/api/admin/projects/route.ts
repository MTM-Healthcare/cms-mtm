import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ isFeatured: "desc" }, { order: "asc" }],
    });
    return ok(projects);
  } catch {
    return err("Failed to fetch projects", 500);
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const body = await req.json();
    const project = await prisma.project.create({ data: body });
    return ok(project, 201);
  } catch {
    return err("Failed to create project", 500);
  }
}
