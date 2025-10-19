import Navbar from "@/components/Navbar";
import Feed from "@/components/Feed";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-3xl mx-auto p-4">
        <Feed />
      </main>
    </div>
  );
}
