"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function ComposePage() {
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!file) {
      setError("Please choose an image");
      return;
    }
    const fd = new FormData();
    fd.append("file", file);
    const up = await fetch("/api/upload", { method: "POST", body: fd });
    if (!up.ok) {
      setError("Upload failed");
      return;
    }
    const { url } = await up.json();
    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageUrl: url, caption }),
    });
    if (!res.ok) {
      setError("Failed to create post");
      return;
    }
    router.push("/");
  }

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-xl font-semibold mb-4">Create Post</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        <textarea
          className="w-full border rounded p-2"
          placeholder="Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Post</button>
      </form>
    </div>
  );
}
