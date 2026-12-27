import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/app/_lib/prisma";

type Props = {
  params: Promise<{ id: string }>;
};

const Page: React.FC<Props> = async ({ params }) => {
  const { id } = await params;
  const categoryName = decodeURIComponent(id);

  // カテゴリと関連する記事を取得
  const category = await prisma.category.findUnique({
    where: {
      name: categoryName,
    },
    include: {
      posts: {
        include: {
          post: true,
        },
      },
    },
  });

  if (!category || category.posts.length === 0) {
    notFound();
  }

  return (
    <main className="space-y-6">
      <Link href="/categories" className="text-sm text-blue-600">
        ← カテゴリ一覧に戻る
      </Link>

      <h1 className="text-3xl font-bold">{category.name}</h1>

      <div className="grid gap-4">
        {category.posts.map(({ post }) => (
          <Link
            key={post.id}
            href={`/posts/${post.id}`}
            className="rounded-xl border p-5 transition hover:bg-slate-50"
          >
            <h2 className="text-xl font-bold">{post.title}</h2>

            <p className="mt-2 text-sm text-slate-500">
              {post.createdAt.toLocaleDateString("ja-JP")}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default Page;
