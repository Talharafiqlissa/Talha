"use client";

import Image from "next/image";
import { useState } from "react";

type Author = { id: string; username: string; image: string | null };
type Post = {
  id: string;
  imageUrl: string;
  caption: string | null;
  author: Author;
  _count: { likes: number; comments: number };
  _liked?: boolean;
};

export default function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState<boolean>(post._liked ?? false);
  const [likeCount, setLikeCount] = useState<number>(post._count?.likes ?? 0);

  async function toggleLike() {
    const method = liked ? "DELETE" : "POST";
    setLiked(!liked);
    setLikeCount((c: number) => c + (liked ? -1 : 1));
    await fetch(`/api/posts/${post.id}/like`, { method });
  }

  return (
    <article className="border rounded">
      <div className="p-3 text-sm text-gray-700">@{post.author?.username}</div>
      <Image src={post.imageUrl} alt="post image" width={800} height={800} className="w-full h-auto object-cover" />
      {post.caption && <div className="p-3">{post.caption}</div>}
      <div className="p-3 flex items-center gap-4">
        <button className="px-3 py-1 border rounded" onClick={toggleLike}>
          {liked ? "Unlike" : "Like"} ({likeCount})
        </button>
      </div>
    </article>
  );
}
