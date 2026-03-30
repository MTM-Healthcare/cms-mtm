import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);

  try {
    const slides = await prisma.heroSlide.findMany({ orderBy: { order: "asc" } });
    return ok(slides);
  } catch {
    return err("Failed to fetch slides", 500);
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);

  try {
    const body = await req.json();
    const slide = await prisma.heroSlide.create({ data: body });
    return ok(slide, 201);
  } catch {
    return err("Failed to create slide", 500);
  }
}
