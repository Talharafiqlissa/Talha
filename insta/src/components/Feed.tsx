"use client";

import useSWR from "swr";
import PostCard from "@/components/PostCard";

type Author = { id: string; username: string; image: string | null };
type Post = {
  id: string;
  imageUrl: string;
  caption: string | null;
  author: Author;
  _count: { likes: number; comments: number };
};

const fetcher = (url: string): Promise<{ posts: Post[] }> =>
  fetch(url).then((r) => r.json());

export default function Feed() {
  const { data, isLoading } = useSWR<{ posts: Post[] }>("/api/posts", fetcher);
  if (isLoading) return <p className="p-4">Loading…</p>;
  const posts = data?.posts ?? [];
  return (
    <div className="space-y-6">
      {posts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </div>
  );
}
