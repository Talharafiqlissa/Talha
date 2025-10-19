import { prisma } from "@/lib/db";
import Image from "next/image";

export default async function ProfilePage({ params }: { params: { username: string } }) {
  const user = await prisma.user.findUnique({
    where: { username: params.username },
    select: {
      id: true,
      username: true,
      name: true,
      image: true,
      _count: { select: { followers: true, following: true, posts: true } },
      posts: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!user) return <div className="p-4">User not found</div>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-20 h-20 rounded-full bg-gray-200 overflow-hidden relative">
          {user.image && (
            <Image src={user.image} alt="avatar" fill className="object-cover" />
          )}
        </div>
        <div>
          <h1 className="text-2xl font-semibold">{user.username}</h1>
          <p className="text-gray-600">{user.name}</p>
          <p className="text-sm text-gray-500">
            {user._count.posts} posts · {user._count.followers} followers · {user._count.following} following
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {user.posts.map((p) => (
          <div key={p.id} className="relative aspect-square">
            <Image src={p.imageUrl} alt="post" fill className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
