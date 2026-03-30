import { prisma } from "@/lib/prisma";
import { ok, err } from "@/lib/api-response";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session) return err("Unauthorized", 401);
  try {
    const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } });
    return ok(posts);
  } catch {
    return err("Failed to fetch posts", 500);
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
    const post = await prisma.blogPost.create({ data: body });
    return ok(post, 201);
  } catch {
    return err("Failed to create post", 500);
  }
}
