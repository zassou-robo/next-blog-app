import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/app/_lib/prisma";
import { updatePost } from "./actions";
import DeletePostForm from "./DeletePostForm";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const Page: React.FC<Props> = async ({ params }) => {
  const { id } = await params;
  const postId = Number(id);

  if (!Number.isInteger(postId) || postId <= 0) {
    notFound();
  }

  const [post, categories] = await Promise.all([
    prisma.post.findUnique({
      where: { id: postId },
      include: {
        categories: {
          select: {
            categoryId: true,
          },
        },
      },
    }),
    prisma.category.findMany({
      orderBy: {
        name: "asc",
      },
    }),
  ]);

  if (!post) {
    notFound();
  }

  const selectedCategoryIds = post.categories.map((item) => item.categoryId);

  return (
    <main className="max-w-2xl space-y-6">
      <Link
        href="/admin/posts"
        className="text-sm text-blue-600 hover:underline"
      >
        ← 記事一覧に戻る
      </Link>

      <h1 className="text-3xl font-bold">記事編集</h1>

      {/* 編集フォーム */}
      <form
        action={updatePost}
        className="space-y-5 rounded-xl border border-slate-200 p-6"
      >
        <input type="hidden" name="id" value={post.id} />

        <div>
          <label htmlFor="title" className="mb-2 block font-semibold">
            記事タイトル
          </label>

          <input
            type="text"
            id="title"
            name="title"
            defaultValue={post.title}
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-2"
          />
        </div>

        <div>
          <label htmlFor="content" className="mb-2 block font-semibold">
            記事本文
          </label>

          <textarea
            id="content"
            name="content"
            defaultValue={post.content}
            required
            rows={10}
            className="w-full rounded-lg border border-slate-300 px-4 py-2"
          />
        </div>

        <div>
          <p className="mb-2 font-semibold">カテゴリ</p>

          <div className="space-y-2 rounded-lg border border-slate-200 p-4">
            {categories.map((category) => (
              <label key={category.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="categories"
                  value={category.id}
                  defaultChecked={selectedCategoryIds.includes(category.id)}
                  className="h-4 w-4"
                />
                {category.name}
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link
            href="/admin/posts"
            className="rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-50"
          >
            キャンセル
          </Link>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
          >
            保存する
          </button>
        </div>
      </form>

      <DeletePostForm postId={post.id} />
    </main>
  );
};

export default Page;
