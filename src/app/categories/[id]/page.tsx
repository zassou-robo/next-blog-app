import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/app/_lib/posts";

type Props = {
  params: Promise<{ id: string }>;
};

const Page: React.FC<Props> = async ({ params }) => {
  const { id } = await params;
  const category = decodeURIComponent(id);

  const categoryPosts = posts.filter((post) => post.category === category);

  if (categoryPosts.length === 0) {
    notFound();
  }

  return (
    <main className="space-y-6">
      <Link href="/categories" className="text-sm text-blue-600">
        ← カテゴリ一覧に戻る
      </Link>

      <h1 className="text-3xl font-bold">{category}</h1>

      <div className="grid gap-4">
        {categoryPosts.map((post) => (
          <Link
            key={post.id}
            href={`/posts/${post.id}`}
            className="rounded-xl border p-5 transition hover:bg-slate-50"
          >
            <h2 className="text-xl font-bold">{post.title}</h2>
            <p className="mt-2 text-sm text-slate-500">{post.date}</p>
            <p className="mt-3 text-slate-600">{post.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default Page;
