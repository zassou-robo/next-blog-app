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
    <main className="relative left-1/2 -mt-6 min-h-[calc(100vh-76px)] w-screen -translate-x-1/2 bg-[#111111] px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        {/* ヘッダー */}
        <section className="mb-10">
          <Link
            href="/admin"
            className="text-sm font-bold text-gray-400 transition hover:text-[#e60012]"
          >
            ← BACK TO COMMAND CENTER
          </Link>

          <p className="mt-8 mb-3 text-xs font-bold tracking-[0.3em] text-[#e60012]">
            OPERATION / 02
          </p>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1 className="text-4xl font-black italic md:text-5xl">
                CATEGORIES<span className="text-[#e60012]">.</span>
              </h1>
              <p className="mt-3 text-sm text-gray-400">
                カテゴリの追加・編集・管理を行います。
              </p>
            </div>

            <Link
              href="/admin/categories/new"
              className="bg-[#e60012] px-6 py-3 text-sm font-black tracking-wider text-white transition hover:bg-[#b8000e]"
            >
              ＋ NEW CATEGORY
            </Link>
          </div>
        </section>

        {/* カテゴリ一覧 */}
        <section>
          <div className="mb-4 flex items-center justify-between border-b border-gray-700 pb-3">
            <h2 className="text-lg font-black italic">CATEGORY LIST.</h2>

            <span className="text-xs font-bold tracking-widest text-gray-400">
              TOTAL : {categories.length}
            </span>
          </div>

          <div className="overflow-x-auto border border-gray-700 bg-[#1b1b1b]">
            <table className="w-full min-w-[500px] text-left">
              <thead className="bg-[#242424] text-xs tracking-wider text-gray-400">
                <tr>
                  <th className="px-5 py-4">カテゴリ名</th>
                  <th className="px-5 py-4">記事数</th>
                  <th className="px-5 py-4 text-center">操作</th>
                </tr>
              </thead>

              <tbody>
                {categories.map((category) => (
                  <tr
                    key={category.id}
                    className="border-t border-gray-700 transition hover:bg-[#292929]"
                  >
                    <td className="px-5 py-4 font-bold text-white">
                      <span className="mr-3 text-xs text-[#e60012]">
                        #{String(category.id).padStart(3, "0")}
                      </span>
                      {category.name}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-400">
                      {category._count.posts} 件
                    </td>

                    <td className="px-5 py-4 text-center">
                      <Link
                        href={`/admin/categories/${category.id}`}
                        className="inline-block border border-gray-600 px-4 py-2 text-xs font-bold text-gray-300 transition hover:border-[#e60012] hover:bg-[#e60012] hover:text-white"
                      >
                        EDIT →
                      </Link>
                    </td>
                  </tr>
                ))}

                {categories.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-5 py-12 text-center text-sm text-gray-400"
                    >
                      カテゴリがありません。新しいカテゴリを作成してください。
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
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
