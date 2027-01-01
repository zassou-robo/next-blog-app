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
    <main className="relative left-1/2 -mt-6 min-h-[calc(100vh-76px)] w-screen -translate-x-1/2 bg-[#111111] px-6 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        {/* ヘッダー */}
        <section className="mb-10">
          <Link
            href="/admin/posts"
            className="text-sm font-bold text-gray-400 transition hover:text-[#e60012]"
          >
            ← BACK TO ARTICLE LIST
          </Link>

          <p className="mt-8 mb-3 text-xs font-bold tracking-[0.3em] text-[#e60012]">
            OPERATION / 01
          </p>

          <h1 className="text-4xl font-black italic md:text-5xl">
            EDIT POST<span className="text-[#e60012]">.</span>
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            記事の内容やカテゴリを編集します。
          </p>
        </section>

        {/* 編集フォーム */}
        <form
          action={updatePost}
          className="space-y-6 border border-gray-700 bg-[#1b1b1b] p-6 md:p-8"
        >
          <input type="hidden" name="id" value={post.id} />

          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-bold text-gray-200"
            >
              ARTICLE TITLE
            </label>

            <input
              type="text"
              id="title"
              name="title"
              defaultValue={post.title}
              required
              className="w-full border border-gray-700 bg-[#242424] px-4 py-3 text-white transition outline-none placeholder:text-gray-600 focus:border-[#e60012]"
            />
          </div>

          <div>
            <label
              htmlFor="content"
              className="mb-2 block text-sm font-bold text-gray-200"
            >
              ARTICLE CONTENT
            </label>

            <textarea
              id="content"
              name="content"
              defaultValue={post.content}
              required
              rows={12}
              className="w-full resize-y border border-gray-700 bg-[#242424] px-4 py-3 text-white transition outline-none placeholder:text-gray-600 focus:border-[#e60012]"
            />
          </div>

          <div>
            <p className="mb-3 text-sm font-bold text-gray-200">
              SELECT CATEGORIES
            </p>

            <div className="space-y-3 border border-gray-700 bg-[#242424] p-4">
              {categories.map((category) => (
                <label
                  key={category.id}
                  className="flex cursor-pointer items-center gap-3 text-sm text-gray-300 transition hover:text-white"
                >
                  <input
                    type="checkbox"
                    name="categories"
                    value={category.id}
                    defaultChecked={selectedCategoryIds.includes(category.id)}
                    className="h-4 w-4 accent-[#e60012]"
                  />
                  {category.name}
                </label>
              ))}

              {categories.length === 0 && (
                <p className="text-sm text-gray-500">
                  登録されているカテゴリがありません。
                </p>
              )}
            </div>
          </div>

          {/* ボタン */}
          <div className="flex flex-wrap justify-end gap-3 border-t border-gray-700 pt-6">
            <Link
              href="/admin/posts"
              className="border border-gray-600 px-5 py-3 text-sm font-bold text-gray-300 transition hover:bg-[#333333]"
            >
              キャンセル
            </Link>

            <button
              type="submit"
              className="bg-[#e60012] px-6 py-3 text-sm font-black text-white transition hover:bg-[#b8000e]"
            >
              SAVE CHANGES →
            </button>
          </div>
        </form>

        {/* 削除 */}
        <section className="mt-8 border border-red-900/50 bg-[#1b1b1b] p-6">
          <p className="mb-4 text-xs font-bold tracking-widest text-red-400">
            DANGER ZONE
          </p>

          <p className="mb-4 text-sm text-gray-400">
            この記事を削除します。削除後は元に戻せません。
          </p>

          <DeletePostForm postId={post.id} />
        </section>

        <div className="mt-8 border-t border-gray-800 pt-6">
          <Link
            href="/admin"
            className="text-sm font-bold text-gray-400 transition hover:text-[#e60012]"
          >
            ← BACK TO COMMAND CENTER
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Page;
