import Link from "next/link";

const AdminPage: React.FC = () => {
  return (
    <main className="relative left-1/2 -mt-6 min-h-[calc(100vh-76px)] w-screen -translate-x-1/2 bg-[#111111] px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        {/* ヘッダー */}
        <section className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-[#e60012]" />
            <p className="text-sm font-bold tracking-[0.3em] text-gray-400">
              OPERATION CONTROL CENTER
            </p>
          </div>

          <h1 className="text-4xl font-black tracking-tight italic md:text-6xl">
            PHANTOM <span className="text-[#e60012]">COMMAND.</span>
          </h1>

          <p className="mt-4 text-sm text-gray-400">
            ブログの運営・管理を行う作戦司令室
          </p>

          <div className="mt-6 inline-flex items-center gap-2 border border-green-500/40 bg-green-500/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-xs font-bold tracking-widest text-green-400">
              SYSTEM ONLINE
            </span>
          </div>
        </section>

        {/* 管理メニュー */}
        <section>
          <div className="mb-6 flex items-center gap-4">
            <h2 className="text-xl font-black italic">SELECT OPERATION.</h2>
            <div className="h-px flex-1 bg-gray-700" />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* 記事管理 */}
            <Link
              href="/admin/posts"
              className="group relative overflow-hidden border border-gray-700 bg-[#242424] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#e60012] hover:bg-[#2b2b2b]"
            >
              <div className="absolute top-0 right-0 h-20 w-20 translate-x-8 -translate-y-8 rotate-45 bg-[#e60012] opacity-20 transition group-hover:opacity-60" />

              <p className="mb-6 text-xs font-bold tracking-[0.3em] text-[#e60012]">
                OPERATION / 01
              </p>

              <h3 className="text-3xl font-black italic">POSTS.</h3>

              <p className="mt-3 text-sm text-gray-400">
                記事の作成・編集・管理を行います。
              </p>

              <div className="mt-8 flex items-center justify-between border-t border-gray-700 pt-4">
                <span className="text-xs font-bold tracking-widest text-gray-300">
                  ARTICLE MANAGEMENT
                </span>
                <span className="text-xl text-[#e60012] transition-transform group-hover:translate-x-2">
                  →
                </span>
              </div>
            </Link>

            {/* カテゴリ管理 */}
            <Link
              href="/admin/categories"
              className="group relative overflow-hidden border border-gray-700 bg-[#242424] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#e60012] hover:bg-[#2b2b2b]"
            >
              <div className="absolute top-0 right-0 h-20 w-20 translate-x-8 -translate-y-8 rotate-45 bg-[#e60012] opacity-20 transition group-hover:opacity-60" />

              <p className="mb-6 text-xs font-bold tracking-[0.3em] text-[#e60012]">
                OPERATION / 02
              </p>

              <h3 className="text-3xl font-black italic">CATEGORIES.</h3>

              <p className="mt-3 text-sm text-gray-400">
                カテゴリの追加・編集・管理を行います。
              </p>

              <div className="mt-8 flex items-center justify-between border-t border-gray-700 pt-4">
                <span className="text-xs font-bold tracking-widest text-gray-300">
                  CATEGORY MANAGEMENT
                </span>
                <span className="text-xl text-[#e60012] transition-transform group-hover:translate-x-2">
                  →
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* 下部メッセージ */}
        <section className="mt-12 border-t border-gray-800 pt-8">
          <p className="text-xs font-bold tracking-[0.3em] text-gray-500">
            MISSION STATEMENT
          </p>

          <p className="mt-3 text-lg font-black text-gray-300 italic">
            CREATE. MANAGE. <span className="text-[#e60012]">CHANGE.</span>
          </p>

          <Link
            href="/"
            className="mt-8 inline-block text-sm font-bold text-gray-400 transition hover:text-[#e60012]"
          >
            ← BACK TO WEBSITE
          </Link>
        </section>
      </div>
    </main>
  );
};

export default AdminPage;
