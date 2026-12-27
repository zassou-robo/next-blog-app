export type Post = {
  id: number;
  title: string;
  date: string;
  category: string;
  description: string;
  content: string;
};

export const posts: Post[] = [
  {
    id: 1,
    title: "Next.jsでブログを作ろう",
    date: "2026.12.27",
    category: "Programming",
    description: "Next.jsを使ったブログアプリ開発を始めました。",
    content:
      "Next.jsを使ったブログアプリの開発を始めました。これからReactやデータベースについて学びながら、少しずつ機能を追加していきます。",
  },
  {
    id: 2,
    title: "Reactの基礎を学ぶ",
    date: "2026.12.26",
    category: "React",
    description: "コンポーネントやStateについて学習します。",
    content:
      "Reactではコンポーネントを組み合わせて画面を作成します。また、Stateを利用することで画面の状態を管理できます。",
  },
];
