import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const createPostSchema = z.object({
  imageUrl: z.string().url(),
  caption: z.string().max(2200).optional(),
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const json = await req.json();
  const parsed = createPostSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { imageUrl, caption } = parsed.data;
  const post = await prisma.post.create({
    data: { authorId: user.id, imageUrl, caption: caption ?? null },
  });
  return NextResponse.json({ post }, { status: 201 });
}

export async function GET() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { id: true, username: true, image: true } },
      _count: { select: { likes: true, comments: true } },
    },
    take: 50,
  });
  return NextResponse.json({ posts });
}
