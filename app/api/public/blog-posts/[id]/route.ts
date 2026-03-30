import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const post = await prisma.blogPost.findUnique({
      where: { id: Number(id), status: "published" },
    });
    if (!post) return err("Post not found", 404);
    return ok(post);
  } catch {
    return err("Failed to fetch post", 500);
  }
}
