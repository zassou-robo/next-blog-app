import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/app/_lib/posts";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const Page: React.FC<Props> = async ({ params }) => {
  const { id } = await params;

  const post = posts.find((post) => post.id === Number(id));

  if (!post) {
    notFound();
  }

  return (
    <main className="space-y-6">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← 記事一覧に戻る
      </Link>

      <article className="rounded-xl border border-slate-200 p-6 shadow-sm">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
          {post.category}
        </span>

        <h1 className="mt-5 text-3xl font-bold">{post.title}</h1>

        <p className="mt-3 text-sm text-slate-500">{post.date}</p>

        <hr className="my-6 border-slate-200" />

        <p className="leading-8 whitespace-pre-wrap text-slate-700">
          {post.content}
        </p>
      </article>
    </main>
  );
};

export default Page;
