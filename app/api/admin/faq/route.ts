import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const faqs = await prisma.fAQ.findMany({ orderBy: [{ category: "asc" }, { order: "asc" }] });
    return ok(faqs);
  } catch {
    return err("Failed to fetch FAQs", 500);
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const body = await req.json();
    const faq = await prisma.fAQ.create({ data: body });
    return ok(faq, 201);
  } catch {
    return err("Failed to create FAQ", 500);
  }
}
