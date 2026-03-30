import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const team = await prisma.teamMember.findMany({ orderBy: [{ isHighlight: "desc" }, { createdAt: "asc" }] });
    return ok(team);
  } catch {
    return err("Failed to fetch team", 500);
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const body = await req.json();
    const member = await prisma.teamMember.create({ data: body });
    return ok(member, 201);
  } catch {
    return err("Failed to create member", 500);
  }
}
