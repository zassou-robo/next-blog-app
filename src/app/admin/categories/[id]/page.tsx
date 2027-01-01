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
    <main className="max-w-xl space-y-6">
      <Link
        href="/admin/categories"
        className="text-sm text-blue-600 hover:underline"
      >
        ← カテゴリ一覧に戻る
      </Link>

      <h1 className="text-3xl font-bold">カテゴリ編集</h1>

      <form
        action={updateCategory}
        className="space-y-5 rounded-xl border border-slate-200 p-6"
      >
        <input type="hidden" name="id" value={category.id} />

        <div>
          <label htmlFor="name" className="mb-2 block font-semibold">
            カテゴリ名
          </label>

          <input
            type="text"
            id="name"
            name="name"
            defaultValue={category.name}
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex justify-end gap-3">
          <Link
            href="/admin/categories"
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
      <DeleteCategoryForm categoryId={category.id} />
    </main>
  );
};

export default Page;
