"use server";

import { prisma } from "@/app/_lib/prisma";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const title = formData.get("title");
  const content = formData.get("content");
  const categoryIds = formData.getAll("categories");

  if (
    typeof title !== "string" ||
    title.trim() === "" ||
    typeof content !== "string" ||
    content.trim() === ""
  ) {
    return;
  }

  const ids = categoryIds
    .map(Number)
    .filter((id) => Number.isInteger(id) && id > 0);

  await prisma.post.create({
    data: {
      title: title.trim(),
      content: content.trim(),
      categories: {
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
