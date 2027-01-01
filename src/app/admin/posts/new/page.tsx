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
    <main className="relative left-1/2 -mt-6 min-h-[calc(100vh-76px)] w-screen -translate-x-1/2 bg-[#111111] px-6 py-12 text-white">
      <div className="mx-auto max-w-3xl">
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
            NEW POST<span className="text-[#e60012]">.</span>
          </h1>

          <p className="mt-3 text-sm text-gray-400">新しい記事を作成します。</p>
        </section>

        <form
          action={createPost}
          className="space-y-6 border border-gray-700 bg-[#1b1b1b] p-6 md:p-8"
        >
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
              required
              className="w-full border border-gray-700 bg-[#242424] px-4 py-3 text-white transition outline-none placeholder:text-gray-500 focus:border-[#e60012]"
              placeholder="記事のタイトルを入力"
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
              required
              rows={12}
              className="w-full resize-y border border-gray-700 bg-[#242424] px-4 py-3 text-white transition outline-none placeholder:text-gray-500 focus:border-[#e60012]"
              placeholder="記事の本文を入力"
            />
          </div>

          {/* 画像選択 */}
          <div>
            <label
              htmlFor="image"
              className="mb-2 block text-sm font-bold text-gray-200"
            >
              ARTICLE IMAGE
            </label>

            <input
              type="file"
              id="image"
              name="image"
              accept="image/jpeg,image/png,image/webp"
              className="w-full border border-gray-700 bg-[#242424] px-4 py-3 text-sm text-gray-300 file:mr-4 file:border-0 file:bg-[#e60012] file:px-4 file:py-2 file:font-bold file:text-white hover:file:bg-[#b8000e]"
            />

            <p className="mt-2 text-xs text-gray-500">
              JPEG・PNG・WebP形式、5MB以下。画像は任意です。
            </p>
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
                    className="h-4 w-4 accent-[#e60012]"
                  />
                  {category.name}
                </label>
              ))}

              {categories.length === 0 && (
                <p className="text-sm text-gray-500">
                  登録されているカテゴリがありません。
                  先にカテゴリを作成してください。
                </p>
              )}
            </div>
          </div>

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
              CREATE POST →
            </button>
          </div>
        </form>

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
