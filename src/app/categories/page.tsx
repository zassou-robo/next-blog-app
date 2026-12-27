import Link from "next/link";
import { prisma } from "@/app/_lib/prisma";

const Page: React.FC = async () => {
  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: {
          posts: true,
        },
      },
    },
    orderBy: {
      id: "asc",
    },
  });

  return (
    <main className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">カテゴリ管理</h1>

        <Link
          href="/admin/categories/new"
          className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          新規作成
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200">
        <table className="w-full text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3">カテゴリ名</th>
              <th className="px-4 py-3">記事数</th>
              <th className="px-4 py-3">操作</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => (
              <tr key={category.id} className="border-t">
                <td className="px-4 py-3 font-semibold">{category.name}</td>

                <td className="px-4 py-3">{category._count.posts} 件</td>

                <td className="px-4 py-3">
                  <Link
                    href={`/admin/categories/${category.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    編集
                  </Link>
                </td>
              </tr>
            ))}

            {categories.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="px-4 py-6 text-center text-slate-500"
                >
                  カテゴリがありません。
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default Page;
