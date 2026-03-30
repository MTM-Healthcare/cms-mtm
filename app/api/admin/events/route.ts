import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const events = await prisma.event.findMany({ orderBy: { createdAt: "desc" } });
    return ok(events);
  } catch {
    return err("Failed to fetch events", 500);
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const body = await req.json();
    if (body.status === "published" && !body.publishedAt) {
      body.publishedAt = new Date().toISOString();
    }
    const event = await prisma.event.create({ data: body });
    return ok(event, 201);
  } catch {
    return err("Failed to create event", 500);
  }
}
