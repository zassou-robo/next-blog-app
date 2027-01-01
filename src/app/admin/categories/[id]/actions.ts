"use server";

import { prisma } from "@/app/_lib/prisma";
import { redirect } from "next/navigation";

export async function updateCategory(formData: FormData) {
  const id = Number(formData.get("id"));
  const name = formData.get("name");

  // 入力値の確認
  if (
    !Number.isInteger(id) ||
    id <= 0 ||
    typeof name !== "string" ||
    name.trim() === ""
  ) {
    return;
  }

  // カテゴリを更新
  await prisma.category.update({
    where: {
      id,
    },
    data: {
      name: name.trim(),
    },
  });

  // 更新後、カテゴリ一覧へ戻る
  redirect("/admin/categories");
}
