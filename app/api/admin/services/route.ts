import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const services = await prisma.healthService.findMany({
      include: { category: true },
      orderBy: { createdAt: "desc" },
    });
    return ok(services);
  } catch {
    return err("Failed to fetch services", 500);
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const body = await req.json();
    const service = await prisma.healthService.create({ data: body });
    return ok(service, 201);
  } catch {
    return err("Failed to create service", 500);
  }
}
