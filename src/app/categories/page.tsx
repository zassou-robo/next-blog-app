import Link from "next/link";
import { prisma } from "@/app/_lib/prisma";

const Page: React.FC = async () => {
  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: {
          posts: true,
        },
      },
    },
    orderBy: {
      name: "asc",
    },
  });

  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-bold">カテゴリ一覧</h1>

      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/categories/${encodeURIComponent(category.name)}`}
            className="rounded-xl border p-5 transition hover:bg-slate-50"
          >
            <h2 className="text-xl font-bold">{category.name}</h2>

            <p className="mt-2 text-sm text-slate-500">
              {category._count.posts} 件の記事
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default Page;
