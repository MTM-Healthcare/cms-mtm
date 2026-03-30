import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const cats = await prisma.serviceCategory.findMany({ orderBy: { order: "asc" } });
    return ok(cats);
  } catch {
    return err("Failed to fetch categories", 500);
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const body = await req.json();
    const cat = await prisma.serviceCategory.create({ data: body });
    return ok(cat, 201);
  } catch {
    return err("Failed to create category", 500);
  }
}
