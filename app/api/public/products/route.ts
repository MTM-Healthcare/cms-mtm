import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
    });
    return ok(products);
  } catch {
    return err("Failed to fetch products", 500);
  }
}
