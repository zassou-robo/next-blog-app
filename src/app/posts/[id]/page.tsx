import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/app/_lib/prisma";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const Page: React.FC<Props> = async ({ params }) => {
  const { id } = await params;

  // IDが数値でなければ404
  const postId = Number(id);

  if (!Number.isInteger(postId) || postId <= 0) {
    notFound();
  }

  // データベースから記事を取得
  const post = await prisma.post.findUnique({
    where: {
      id: postId,
    },
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
  });

  if (!post) {
    notFound();
  }

  return (
    <main className="space-y-6">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← 記事一覧に戻る
      </Link>

      <article className="rounded-xl border border-slate-200 p-6 shadow-sm">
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

        <h1 className="mt-5 text-3xl font-bold">{post.title}</h1>

        <p className="mt-3 text-sm text-slate-500">
          {post.createdAt.toLocaleDateString("ja-JP")}
        </p>

        <hr className="my-6 border-slate-200" />

        <p className="leading-8 whitespace-pre-wrap text-slate-700">
          {post.content}
        </p>
      </article>
    </main>
  );
};

export default Page;
