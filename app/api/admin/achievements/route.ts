import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const items = await prisma.achievement.findMany({ orderBy: { order: "asc" } });
    return ok(items);
  } catch {
    return err("Failed to fetch achievements", 500);
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const body = await req.json();
    const item = await prisma.achievement.create({ data: body });
    return ok(item, 201);
  } catch {
    return err("Failed to create achievement", 500);
  }
}
