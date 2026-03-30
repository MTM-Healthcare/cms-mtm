import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    const faqs = await prisma.fAQ.findMany({
      where: {
        isActive: true,
        ...(category ? { category } : {}),
      },
      orderBy: { order: "asc" },
    });
    return ok(faqs);
  } catch {
    return err("Failed to fetch FAQs", 500);
  }
}
