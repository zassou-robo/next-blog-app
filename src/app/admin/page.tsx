import Link from "next/link";

const Page: React.FC = () => {
  return (
    <main className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">管理画面</h1>
        <p className="mt-2 text-slate-500">
          ブログの記事やカテゴリを管理できます。
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Link
          href="/admin/posts"
          className="rounded-xl border border-slate-200 p-6 shadow-sm transition hover:bg-slate-50"
        >
          <h2 className="text-xl font-bold">記事管理</h2>
          <p className="mt-2 text-sm text-slate-500">
            記事の新規作成・編集・削除を行います。
          </p>
          <p className="mt-5 font-semibold text-blue-600">記事管理へ →</p>
        </Link>

        <Link
          href="/admin/categories"
          className="rounded-xl border border-slate-200 p-6 shadow-sm transition hover:bg-slate-50"
        >
          <h2 className="text-xl font-bold">カテゴリ管理</h2>
          <p className="mt-2 text-sm text-slate-500">
            カテゴリの新規作成・編集を行います。
          </p>
          <p className="mt-5 font-semibold text-blue-600">カテゴリ管理へ →</p>
        </Link>
      </div>
    </main>
  );
};

export default Page;
