import Link from "next/link";
import { prisma } from "@/app/_lib/prisma";
import { createPost } from "./actions";

const Page: React.FC = async () => {
  const categories = await prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <main className="max-w-2xl space-y-6">
      <Link
        href="/admin/posts"
        className="text-sm text-blue-600 hover:underline"
      >
        ← 記事一覧に戻る
      </Link>

      <h1 className="text-3xl font-bold">記事新規作成</h1>

      <form
        action={createPost}
        className="space-y-5 rounded-xl border border-slate-200 p-6"
      >
        <div>
          <label htmlFor="title" className="mb-2 block font-semibold">
            記事タイトル
          </label>

          <input
            type="text"
            id="title"
            name="title"
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-2"
            placeholder="記事のタイトルを入力"
          />
        </div>

        <div>
          <label htmlFor="content" className="mb-2 block font-semibold">
            記事本文
          </label>

          <textarea
            id="content"
            name="content"
            required
            rows={10}
            className="w-full rounded-lg border border-slate-300 px-4 py-2"
            placeholder="記事の本文を入力"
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
                  className="h-4 w-4"
                />
                {category.name}
              </label>
            ))}

            {categories.length === 0 && (
              <p className="text-sm text-slate-500">
                登録されているカテゴリがありません。
              </p>
            )}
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
            記事を作成
          </button>
        </div>
      </form>
    </main>
  );
};

export default Page;
