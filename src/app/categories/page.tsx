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
      name: "asc",
    },
  });

  return (
    <main className="space-y-12 pb-16">
      {/* ========================================
          ページタイトル
      ======================================== */}

      <header className="relative isolate overflow-hidden bg-black px-7 py-12 text-white md:px-12 md:py-16">
        <div className="absolute -top-10 -right-10 -z-10 h-56 w-56 rotate-12 bg-[#e60012]" />

        <p className="text-xs font-black tracking-[0.35em] text-[#e60012]">
          EXPLORE YOUR INTERESTS
        </p>

        <h1 className="mt-5 text-5xl font-black tracking-tight italic md:text-7xl">
          CATEGORY<span className="text-[#e60012]">.</span>
        </h1>

        <p className="mt-6 text-sm font-bold text-gray-300">
          興味のあるジャンルから記事を探そう。
        </p>

        <div className="mt-8 h-2 w-24 bg-[#e60012]" />
      </header>

      {/* ========================================
          カテゴリ一覧
      ======================================== */}

      <section>
        <div className="mb-8 flex items-end justify-between border-b-4 border-black pb-3">
          <div>
            <p className="mb-1 text-xs font-black tracking-[0.3em] text-[#e60012]">
              SELECT YOUR TOPIC
            </p>

            <h2 className="text-3xl font-black italic md:text-4xl">
              ALL CATEGORIES<span className="text-[#e60012]">.</span>
            </h2>
          </div>

          <span className="text-sm font-black text-gray-400">
            {String(categories.length).padStart(2, "0")} ITEMS
          </span>
        </div>

        {categories.length === 0 ? (
          <div className="border-2 border-black bg-white p-10 text-center">
            <p className="text-xl font-black">NO CATEGORIES.</p>
            <p className="mt-3 text-sm text-gray-500">
              まだカテゴリが登録されていません。
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                href={`/categories/${encodeURIComponent(category.name)}`}
                className="group relative block overflow-hidden border-2 border-black bg-white p-6 shadow-[5px_5px_0px_#111] transition duration-200 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[2px_2px_0px_#e60012]"
              >
                {/* 番号と矢印 */}

                <div className="flex items-center justify-between">
                  <span className="text-sm font-black tracking-widest text-[#e60012]">
                    CATEGORY / {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-3xl font-black transition group-hover:translate-x-2 group-hover:text-[#e60012]">
                    ↗
                  </span>
                </div>

                {/* カテゴリ名 */}

                <h3 className="mt-8 text-3xl font-black break-words transition group-hover:text-[#e60012]">
                  {category.name}
                </h3>

                {/* 記事数 */}

                <div className="mt-8 flex items-center justify-between border-t-2 border-black pt-4">
                  <span className="text-xs font-black tracking-widest text-gray-500">
                    AVAILABLE ARTICLES
                  </span>

                  <span className="text-lg font-black">
                    {category._count.posts}
                    <span className="ml-1 text-xs text-[#e60012]">POSTS</span>
                  </span>
                </div>

                {/* 下部の赤いライン */}

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#e60012] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* ========================================
          下部メッセージ
      ======================================== */}

      <section className="relative overflow-hidden bg-[#e60012] px-7 py-10 text-white md:px-12">
        <div className="absolute -top-8 -right-8 h-36 w-36 rotate-12 bg-black" />

        <div className="relative">
          <p className="text-xs font-black tracking-[0.3em]">
            FIND SOMETHING NEW
          </p>

          <h2 className="mt-3 text-3xl font-black italic md:text-4xl">
            KNOWLEDGE IS POWER.
          </h2>

          <p className="mt-4 text-sm font-bold">
            新しい発見が、次の挑戦につながる。
          </p>
        </div>
      </section>
    </main>
  );
};

export default Page;
