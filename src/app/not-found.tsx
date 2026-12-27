import Link from "next/link";

const NotFound: React.FC = () => {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-7xl font-bold text-slate-300">404</p>

      <h1 className="mt-6 text-2xl font-bold text-slate-800">
        ページが見つかりません
      </h1>

      <p className="mt-3 text-slate-500">
        お探しのページは存在しないか、削除された可能性があります。
      </p>

      <Link
        href="/"
        className="mt-8 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        トップページに戻る
      </Link>
    </main>
  );
};

export default NotFound;
