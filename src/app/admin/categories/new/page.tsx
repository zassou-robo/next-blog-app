import Link from "next/link";
import { createCategory } from "./actions";

const Page: React.FC = () => {
  return (
    <main className="relative left-1/2 -mt-6 min-h-[calc(100vh-76px)] w-screen -translate-x-1/2 bg-[#111111] px-6 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        {/* ヘッダー */}
        <section className="mb-10">
          <Link
            href="/admin/categories"
            className="text-sm font-bold text-gray-400 transition hover:text-[#e60012]"
          >
            ← BACK TO CATEGORY LIST
          </Link>

          <p className="mt-8 mb-3 text-xs font-bold tracking-[0.3em] text-[#e60012]">
            OPERATION / 02
          </p>

          <h1 className="text-4xl font-black italic md:text-5xl">
            NEW CATEGORY<span className="text-[#e60012]">.</span>
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            新しいカテゴリを作成します。
          </p>
        </section>

        {/* 新規作成フォーム */}
        <form
          action={createCategory}
          className="space-y-6 border border-gray-700 bg-[#1b1b1b] p-6 md:p-8"
        >
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-bold text-gray-200"
            >
              CATEGORY NAME
            </label>

            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full border border-gray-700 bg-[#242424] px-4 py-3 text-white transition outline-none placeholder:text-gray-500 focus:border-[#e60012]"
              placeholder="例：Programming"
            />
          </div>

          <div className="flex flex-wrap justify-end gap-3 border-t border-gray-700 pt-6">
            <Link
              href="/admin/categories"
              className="border border-gray-600 px-5 py-3 text-sm font-bold text-gray-300 transition hover:bg-[#333333]"
            >
              キャンセル
            </Link>

            <button
              type="submit"
              className="bg-[#e60012] px-6 py-3 text-sm font-black text-white transition hover:bg-[#b8000e]"
            >
              CREATE CATEGORY →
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
