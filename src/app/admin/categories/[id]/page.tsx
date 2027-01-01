import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/app/_lib/prisma";
import { updateCategory } from "./actions";
import DeleteCategoryForm from "./DeleteCategoryForm";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const Page: React.FC<Props> = async ({ params }) => {
  const { id } = await params;
  const categoryId = Number(id);

  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    notFound();
  }

  const category = await prisma.category.findUnique({
    where: {
      id: categoryId,
    },
  });

  if (!category) {
    notFound();
  }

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
            EDIT CATEGORY<span className="text-[#e60012]">.</span>
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            カテゴリの名前を編集します。
          </p>
        </section>

        {/* 編集フォーム */}
        <form
          action={updateCategory}
          className="space-y-6 border border-gray-700 bg-[#1b1b1b] p-6 md:p-8"
        >
          <input type="hidden" name="id" value={category.id} />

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
              defaultValue={category.name}
              required
              className="w-full border border-gray-700 bg-[#242424] px-4 py-3 text-white transition outline-none placeholder:text-gray-600 focus:border-[#e60012]"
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
            カテゴリを削除します。関連付けられた記事自体は削除されません。
          </p>

          <DeleteCategoryForm categoryId={category.id} />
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
