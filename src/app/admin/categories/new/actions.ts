"use server";

import { prisma } from "@/app/_lib/prisma";
import { redirect } from "next/navigation";

export async function createCategory(formData: FormData) {
  const name = formData.get("name");

  if (typeof name !== "string" || name.trim() === "") {
    return;
  }

  await prisma.category.create({
    data: {
      name: name.trim(),
    },
  });

  redirect("/admin/categories");
}
