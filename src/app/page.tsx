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
    <main className="space-y-14 pb-16">
      {/* メインビジュアル */}
      <section className="relative isolate overflow-hidden bg-[#e60012] px-7 py-16 text-white shadow-xl md:px-12 md:py-24">
        <div className="absolute -top-10 -right-12 -z-10 h-64 w-64 rotate-12 bg-black md:h-80 md:w-80" />
        <div className="absolute bottom-0 left-0 -z-10 h-5 w-full bg-black" />

        <p className="mb-5 text-sm font-black tracking-[0.35em]">
          WELCOME TO MY WORLD
        </p>

        <h1 className="text-6xl leading-[0.85] font-black tracking-tighter italic md:text-8xl">
          MY
          <br />
          BLOG<span className="text-black">.</span>
        </h1>

        <div className="mt-10 max-w-md -rotate-2 bg-black px-5 py-3">
          <p className="text-sm font-black tracking-widest md:text-base">
            THINK. CREATE. CHALLENGE.
          </p>
        </div>

        <p className="mt-8 max-w-md text-sm leading-7 font-bold md:text-base">
          日々の学びや開発記録を発信するブログ。
          <br />
          新しい知識と挑戦を、ここに記録する。
        </p>

        <div className="mt-10">
          <Link
            href="#latest-posts"
            className="inline-block -skew-x-12 border-2 border-white bg-white px-7 py-3 font-black text-black transition hover:bg-black hover:text-white"
          >
            <span className="inline-block skew-x-12">EXPLORE POSTS →</span>
          </Link>
        </div>

        <p className="absolute right-7 bottom-7 rotate-90 text-xs font-black tracking-[0.3em]">
          EST. 2026
        </p>
      </section>

      {/* 最新記事 */}
      <section id="latest-posts">
        <div className="mb-8 flex items-end justify-between border-b-4 border-black pb-3">
          <div>
            <p className="mb-1 text-xs font-black tracking-[0.3em] text-[#e60012]">
              LATEST UPDATES
            </p>

            <h2 className="text-3xl font-black tracking-tight italic md:text-4xl">
              NEW POSTS<span className="text-[#e60012]">.</span>
            </h2>
          </div>

          <span className="text-sm font-black text-gray-400">ARTICLES</span>
        </div>

        {posts.length === 0 ? (
          <div className="border-2 border-black bg-white p-10 text-center">
            <p className="text-xl font-black">NO POSTS YET.</p>
            <p className="mt-3 text-sm text-gray-500">まだ記事がありません。</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((post, index) => (
              <Link
                href={`/posts/${post.id}`}
                key={post.id}
                className="group relative block overflow-hidden border-2 border-black bg-white shadow-[5px_5px_0px_#111] transition duration-200 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[2px_2px_0px_#e60012]"
              >
                {/* 記事番号 */}
                <div className="flex items-center justify-between bg-black px-5 py-3 text-white">
                  <span className="text-xs font-black tracking-widest">
                    ARTICLE NO. {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-xs font-bold text-[#e60012]">
                    READ MORE ↗
                  </span>
                </div>

                {/* 記事画像 */}
                {post.imageUrl && (
                  <div className="aspect-video overflow-hidden border-b-2 border-black bg-gray-200">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="p-6">
                  {/* カテゴリ */}
                  <div className="mb-5 flex flex-wrap gap-2">
                    {post.categories.map(({ category }) => (
                      <span
                        key={category.id}
                        className="bg-[#e60012] px-3 py-1 text-xs font-black text-white"
                      >
                        {category.name}
                      </span>
                    ))}
                  </div>

                  {/* タイトル */}
                  <h3 className="min-h-16 text-2xl leading-tight font-black transition group-hover:text-[#e60012]">
                    {post.title}
                  </h3>

                  {/* 日付 */}
                  <div className="mt-8 flex items-center justify-between border-t-2 border-gray-200 pt-4">
                    <span className="text-xs font-bold tracking-wider text-gray-500">
                      {post.createdAt.toLocaleDateString("ja-JP")}
                    </span>

                    <span className="text-2xl font-black text-[#e60012] transition group-hover:translate-x-2">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* フッター風メッセージ */}
      <section className="relative overflow-hidden bg-black px-7 py-12 text-white md:px-12">
        <div className="absolute -top-10 -right-10 h-40 w-40 rotate-12 bg-[#e60012]" />

        <div className="relative">
          <p className="text-xs font-black tracking-[0.3em] text-[#e60012]">
            THE JOURNEY CONTINUES
          </p>

          <h2 className="mt-4 text-3xl font-black italic md:text-5xl">
            NEVER STOP
            <br />
            CREATING.
          </h2>

          <p className="mt-5 text-sm text-gray-300">学び続け、挑戦し続ける。</p>
        </div>
      </section>
    </main>
  );
};

export default Page;
