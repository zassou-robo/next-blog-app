import { prisma } from "./prisma";

async function main() {
  // カテゴリを作成
  const category = await prisma.category.create({
    data: {
      name: "Programming",
    },
  });

  // 記事を作成
  const post = await prisma.post.create({
    data: {
      title: "Prismaでブログを作ろう",
      content: "SQLiteとPrismaを使って記事を管理します。",
      categories: {
        create: {
          categoryId: category.id,
        },
      },
    },
  });

  console.log("記事を登録しました！");
  console.log(post);

  // 記事とカテゴリを取得
  const posts = await prisma.post.findMany({
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
  });

  console.log("登録された記事一覧：");
  console.dir(posts, { depth: null });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
