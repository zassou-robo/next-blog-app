import Link from "next/link";
import { prisma } from "@/app/_lib/prisma";

const Page: React.FC = async () => {
  const posts = await prisma.post.findMany({
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">記事管理</h1>

        <Link
          href="/admin/posts/new"
          className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          新規作成
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200">
        <table className="w-full text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3">記事タイトル</th>
              <th className="px-4 py-3">カテゴリ</th>
              <th className="px-4 py-3">投稿日</th>
              <th className="px-4 py-3">操作</th>
            </tr>
          </thead>

          <tbody>
            {posts.map((post) => (
              <tr key={post.id} className="border-t">
                <td className="px-4 py-3 font-semibold">{post.title}</td>

                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {post.categories.map(({ category }) => (
                      <span
                        key={category.id}
                        className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-700"
                      >
                        {category.name}
                      </span>
                    ))}
                  </div>
                </td>

                <td className="px-4 py-3">
                  {post.createdAt.toLocaleDateString("ja-JP")}
                </td>

                <td className="px-4 py-3">
                  <Link
                    href={`/admin/posts/${post.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    編集
                  </Link>
                </td>
              </tr>
            ))}

            {posts.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-6 text-center text-slate-500"
                >
                  記事がありません。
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
