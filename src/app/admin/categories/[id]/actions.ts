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
    where: { id },
    data: {
      name: name.trim(),
    },
  });

  redirect("/admin/categories");
}

export async function deleteCategory(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    return;
  }

  // カテゴリを削除
  await prisma.category.delete({
    where: { id },
  });

  redirect("/admin/categories");
}
