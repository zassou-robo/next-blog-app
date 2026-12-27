import Link from "next/link";
import { posts } from "@/app/_lib/posts";

const Page: React.FC = () => {
  const categories = Array.from(new Set(posts.map((post) => post.category)));

  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-bold">カテゴリ一覧</h1>

      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <Link
            key={category}
            href={`/categories/${encodeURIComponent(category)}`}
            className="rounded-xl border p-5 transition hover:bg-slate-50"
          >
            <h2 className="text-xl font-bold">{category}</h2>
            <p className="mt-2 text-sm text-slate-500">
              {posts.filter((post) => post.category === category).length}{" "}
              件の記事
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default Page;
