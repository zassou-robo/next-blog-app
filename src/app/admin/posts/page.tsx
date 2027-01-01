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
    <main className="relative left-1/2 -mt-6 min-h-[calc(100vh-76px)] w-screen -translate-x-1/2 bg-[#111111] px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        {/* ページヘッダー */}
        <section className="mb-10">
          <p className="mb-3 text-xs font-bold tracking-[0.3em] text-[#e60012]">
            OPERATION / 01
          </p>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1 className="text-4xl font-black italic md:text-5xl">
                POSTS<span className="text-[#e60012]">.</span>
              </h1>
              <p className="mt-3 text-sm text-gray-400">
                記事の作成・編集・管理を行います。
              </p>
            </div>

            <Link
              href="/admin/posts/new"
              className="bg-[#e60012] px-6 py-3 text-sm font-black tracking-wider text-white transition hover:bg-[#b8000e]"
            >
              ＋ NEW POST
            </Link>
          </div>
        </section>

        {/* 記事一覧 */}
        <section>
          <div className="mb-4 flex items-center justify-between border-b border-gray-700 pb-3">
            <h2 className="text-lg font-black italic">ARTICLE LIST.</h2>

            <span className="text-xs font-bold tracking-widest text-gray-400">
              TOTAL : {posts.length}
            </span>
          </div>

          <div className="overflow-x-auto border border-gray-700 bg-[#1b1b1b]">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-[#242424] text-xs tracking-wider text-gray-400">
                <tr>
                  <th className="px-5 py-4">記事タイトル</th>
                  <th className="px-5 py-4">カテゴリ</th>
                  <th className="px-5 py-4">投稿日</th>
                  <th className="px-5 py-4 text-center">操作</th>
                </tr>
              </thead>

              <tbody>
                {posts.map((post) => (
                  <tr
                    key={post.id}
                    className="border-t border-gray-700 transition hover:bg-[#292929]"
                  >
                    <td className="px-5 py-4 font-bold text-white">
                      <span className="mr-3 text-xs text-[#e60012]">
                        #{String(post.id).padStart(3, "0")}
                      </span>
                      {post.title}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        {post.categories.map(({ category }) => (
                          <span
                            key={category.id}
                            className="border border-[#e60012]/40 bg-[#e60012]/10 px-2 py-1 text-xs font-semibold text-red-400"
                          >
                            {category.name}
                          </span>
                        ))}
                        {post.categories.length === 0 && (
                          <span className="text-xs text-gray-500">未設定</span>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-400">
                      {post.createdAt.toLocaleDateString("ja-JP")}
                    </td>

                    <td className="px-5 py-4 text-center">
                      <Link
                        href={`/admin/posts/${post.id}`}
                        className="inline-block border border-gray-600 px-4 py-2 text-xs font-bold text-gray-300 transition hover:border-[#e60012] hover:bg-[#e60012] hover:text-white"
                      >
                        EDIT →
                      </Link>
                    </td>
                  </tr>
                ))}

                {posts.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-12 text-center text-sm text-gray-400"
                    >
                      記事がありません。新しい記事を作成してください。
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* 下部ナビゲーション */}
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
