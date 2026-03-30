import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const config = await prisma.siteConfig.findUnique({ where: { id: 1 } });
    return ok(config);
  } catch {
    return err("Failed to fetch site config", 500);
  }
}

export async function PUT(req: Request) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const body = await req.json();
    const config = await prisma.siteConfig.upsert({
      where: { id: 1 },
      update: body,
      create: { id: 1, ...body },
    });
    return ok(config);
  } catch {
    return err("Failed to update site config", 500);
  }
}
