"use server";

import { prisma } from "@/app/_lib/prisma";
import { redirect } from "next/navigation";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

export async function createPost(formData: FormData) {
  const title = formData.get("title");
  const content = formData.get("content");
  const categoryIds = formData.getAll("categories");
  const image = formData.get("image");

  if (
    typeof title !== "string" ||
    title.trim() === "" ||
    typeof content !== "string" ||
    content.trim() === ""
  ) {
    return;
  }

  let imageUrl: string | null = null;

  // 画像が選択されている場合
  if (image instanceof File && image.size > 0) {
    const allowedTypes: Record<string, string> = {
      "image/jpeg": ".jpg",
      "image/png": ".png",
      "image/webp": ".webp",
    };

    const extension = allowedTypes[image.type];

    if (!extension || image.size > 5 * 1024 * 1024) {
      throw new Error("画像形式またはファイルサイズが不正です。");
    }

    const fileName = `${randomUUID()}${extension}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");

    await mkdir(uploadDir, { recursive: true });

    const buffer = Buffer.from(await image.arrayBuffer());

    await writeFile(path.join(uploadDir, fileName), buffer);

    imageUrl = `/uploads/${fileName}`;
  }

  const ids = categoryIds
    .map(Number)
    .filter((id) => Number.isInteger(id) && id > 0);

  await prisma.post.create({
    data: {
      title: title.trim(),
      content: content.trim(),
      imageUrl,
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
