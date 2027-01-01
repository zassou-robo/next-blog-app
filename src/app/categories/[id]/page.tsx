import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/app/_lib/prisma";

type Props = {
  params: Promise<{ id: string }>;
};

const Page: React.FC<Props> = async ({ params }) => {
  const { id } = await params;
  const categoryName = decodeURIComponent(id);

  const category = await prisma.category.findUnique({
    where: {
      name: categoryName,
    },
    include: {
      posts: {
        include: {
          post: true,
        },
      },
    },
  });

  if (!category || category.posts.length === 0) {
    notFound();
  }

  const posts = category.posts
    .map(({ post }) => post)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  return (
    <main className="space-y-12 pb-16">
      {/* ========================================
          戻るボタン
      ======================================== */}

      <Link
        href="/categories"
        className="inline-block -skew-x-6 bg-black px-5 py-3 text-sm font-black text-white transition hover:bg-[#e60012]"
      >
        <span className="inline-block skew-x-6">← ALL CATEGORIES</span>
      </Link>

      {/* ========================================
          カテゴリヘッダー
      ======================================== */}

      <header className="relative isolate overflow-hidden bg-[#e60012] px-7 py-14 text-white md:px-12 md:py-20">
        <div className="absolute -top-12 -right-12 -z-10 h-64 w-64 rotate-12 bg-black" />

        <p className="text-xs font-black tracking-[0.35em]">
          CATEGORY / FEATURE
        </p>

        <h1 className="mt-5 text-5xl leading-tight font-black break-words italic md:text-7xl">
          {category.name}
          <span className="text-black">.</span>
        </h1>

        <div className="mt-8 inline-block -rotate-2 bg-black px-5 py-3">
          <p className="text-sm font-black tracking-widest">
            {posts.length} ARTICLES FOUND
          </p>
        </div>

        <div className="absolute bottom-0 left-0 h-2 w-full bg-black" />
      </header>

      {/* ========================================
          記事一覧
      ======================================== */}

      <section>
        <div className="mb-8 flex items-end justify-between border-b-4 border-black pb-3">
          <div>
            <p className="mb-1 text-xs font-black tracking-[0.3em] text-[#e60012]">
              EXPLORE THIS CATEGORY
            </p>

            <h2 className="text-3xl font-black italic md:text-4xl">
              ARTICLES<span className="text-[#e60012]">.</span>
            </h2>
          </div>

          <span className="text-sm font-black text-gray-400">POSTS</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post, index) => (
            <Link
              key={post.id}
              href={`/posts/${post.id}`}
              className="group relative block overflow-hidden border-2 border-black bg-white shadow-[5px_5px_0px_#111] transition duration-200 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[2px_2px_0px_#e60012]"
            >
              <div className="flex items-center justify-between bg-black px-5 py-3 text-white">
                <span className="text-xs font-black tracking-widest">
                  ARTICLE NO. {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-xs font-bold text-[#e60012]">
                  READ MORE ↗
                </span>
              </div>

              <div className="p-6">
                <h3 className="min-h-16 text-2xl leading-tight font-black break-words transition group-hover:text-[#e60012]">
                  {post.title}
                </h3>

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
      </section>

      {/* ========================================
          下部メッセージ
      ======================================== */}

      <section className="relative overflow-hidden bg-black px-7 py-10 text-white md:px-12">
        <div className="absolute -top-8 -right-8 h-36 w-36 rotate-12 bg-[#e60012]" />

        <div className="relative">
          <p className="text-xs font-black tracking-[0.3em] text-[#e60012]">
            KEEP LEARNING
          </p>

          <h2 className="mt-3 text-3xl font-black italic md:text-4xl">
            KNOW MORE.
            <br />
            CREATE MORE.
          </h2>

          <p className="mt-4 text-sm text-gray-300">
            知識を深め、新しいアイデアにつなげよう。
          </p>
        </div>
      </section>
    </main>
  );
};

export default Page;
