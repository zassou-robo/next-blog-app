import Link from "next/link";
import { prisma } from "@/app/_lib/prisma";

const Page: React.FC = async () => {
  const posts = await prisma.post.findMany({
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="space-y-8">
      <section className="rounded-xl bg-slate-100 px-6 py-12">
        <h1 className="text-3xl font-bold text-slate-800">My Blog</h1>
        <p className="mt-3 text-slate-600">
          日々の学びや開発記録を発信するブログ
        </p>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold">最新の記事</h2>

        <div className="grid gap-5">
          {posts.map((post) => (
            <Link
              href={`/posts/${post.id}`}
              key={post.id}
              className="block rounded-xl border border-slate-200 p-5 shadow-sm transition hover:bg-slate-50"
            >
              <div className="flex flex-wrap gap-2">
                {post.categories.map(({ category }) => (
                  <span
                    key={category.id}
                    className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
                  >
                    {category.name}
                  </span>
                ))}
              </div>

              <h3 className="mt-4 text-xl font-bold">{post.title}</h3>

              <p className="mt-2 text-sm text-slate-500">
                {post.createdAt.toLocaleDateString("ja-JP")}
              </p>

              <p className="mt-4 text-sm font-semibold text-blue-600">
                続きを読む →
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Page;
