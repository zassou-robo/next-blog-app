import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/app/_lib/prisma";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const Page: React.FC<Props> = async ({ params }) => {
  const { id } = await params;

  const postId = Number(id);

  if (!Number.isInteger(postId) || postId <= 0) {
    notFound();
  }

  const post = await prisma.post.findUnique({
    where: {
      id: postId,
    },
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
  });

  if (!post) {
    notFound();
  }

  return (
    <main className="space-y-8 pb-16">
      {/* 戻るボタン */}
      <Link
        href="/"
        className="inline-block -skew-x-6 bg-black px-5 py-3 text-sm font-black text-white transition hover:bg-[#e60012]"
      >
        <span className="inline-block skew-x-6">← BACK TO POSTS</span>
      </Link>

      {/* 記事タイトル */}
      <header className="relative isolate overflow-hidden bg-[#e60012] px-7 py-12 text-white md:px-12 md:py-16">
        <div className="absolute -top-12 -right-12 -z-10 h-64 w-64 rotate-12 bg-black" />

        <p className="mb-5 text-xs font-black tracking-[0.3em]">
          ARTICLE / {String(post.id).padStart(3, "0")}
        </p>

        <h1 className="max-w-3xl text-4xl leading-tight font-black md:text-6xl">
          {post.title}
        </h1>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {post.categories.map(({ category }) => (
            <span
              key={category.id}
              className="bg-black px-4 py-2 text-xs font-black text-white"
            >
              {category.name}
            </span>
          ))}

          <span className="text-sm font-bold">
            {post.createdAt.toLocaleDateString("ja-JP")}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 h-2 w-full bg-black" />
      </header>

      {/* 記事メイン画像 */}
      {post.imageUrl && (
        <div className="relative overflow-hidden border-2 border-black bg-black shadow-[7px_7px_0px_#111]">
          <div className="absolute top-0 left-0 z-10 bg-[#e60012] px-5 py-2 text-xs font-black tracking-widest text-white">
            ARTICLE VISUAL
          </div>

          <div className="aspect-video">
            <img
              src={post.imageUrl}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      )}

      {/* 記事本文 */}
      <article className="relative border-2 border-black bg-white shadow-[7px_7px_0px_#111]">
        <div className="flex items-center justify-between bg-black px-5 py-3 text-white">
          <span className="text-xs font-black tracking-widest">
            DOCUMENT / CONTENT
          </span>

          <span className="text-xs font-black text-[#e60012]">
            CONFIDENTIAL
          </span>
        </div>

        <div className="px-6 py-10 md:px-12 md:py-14">
          <div className="mb-8 flex items-center gap-3">
            <div className="h-8 w-2 bg-[#e60012]" />

            <h2 className="text-xl font-black">ARTICLE CONTENT</h2>
          </div>

          <p className="text-base leading-9 whitespace-pre-wrap text-[#333333] md:text-lg">
            {post.content}
          </p>
        </div>
      </article>

      {/* 記事一覧への導線 */}
      <section className="relative overflow-hidden bg-black px-7 py-10 text-white md:px-12">
        <div className="absolute -top-8 -right-8 h-36 w-36 rotate-12 bg-[#e60012]" />

        <div className="relative">
          <p className="text-xs font-black tracking-[0.3em] text-[#e60012]">
            KEEP EXPLORING
          </p>

          <h2 className="mt-3 text-3xl font-black italic md:text-4xl">
            MORE ARTICLES.
          </h2>

          <Link
            href="/"
            className="mt-7 inline-block -skew-x-6 bg-white px-6 py-3 font-black text-black transition hover:bg-[#e60012] hover:text-white"
          >
            <span className="inline-block skew-x-6">VIEW ALL POSTS →</span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Page;
