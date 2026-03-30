import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
    return ok(products);
  } catch {
    return err("Failed to fetch products", 500);
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const body = await req.json();
    const product = await prisma.product.create({ data: body });
    return ok(product, 201);
  } catch {
    return err("Failed to create product", 500);
  }
}
