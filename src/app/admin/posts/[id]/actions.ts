"use server";

import { prisma } from "@/app/_lib/prisma";
import { redirect } from "next/navigation";

export async function updatePost(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = formData.get("title");
  const content = formData.get("content");
  const categoryIds = formData.getAll("categories");

  if (
    !Number.isInteger(id) ||
    id <= 0 ||
    typeof title !== "string" ||
    title.trim() === "" ||
    typeof content !== "string" ||
    content.trim() === ""
  ) {
    return;
  }

  const ids = categoryIds
    .map(Number)
    .filter((categoryId) => Number.isInteger(categoryId) && categoryId > 0);

  await prisma.post.update({
    where: { id },
    data: {
      title: title.trim(),
      content: content.trim(),
      categories: {
        deleteMany: {},
        create: ids.map((categoryId) => ({
          category: {
            connect: { id: categoryId },
          },
        })),
      },
    },
  });

  redirect("/admin/posts");
}

export async function deletePost(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    return;
  }

  await prisma.post.delete({
    where: { id },
  });

  redirect("/admin/posts");
}
