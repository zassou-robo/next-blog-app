import Link from "next/link";
import { createCategory } from "./actions";

const Page: React.FC = () => {
  return (
    <main className="max-w-xl space-y-6">
      <Link
        href="/admin/categories"
        className="text-sm text-blue-600 hover:underline"
      >
        ← カテゴリ一覧に戻る
      </Link>

      <h1 className="text-3xl font-bold">カテゴリ新規作成</h1>

      <form action={createCategory} className="space-y-5">
        <div>
          <label htmlFor="name" className="mb-2 block font-semibold">
            カテゴリ名
          </label>

          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            placeholder="例：Programming"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          作成する
        </button>
      </form>
    </main>
  );
};

export default Page;
