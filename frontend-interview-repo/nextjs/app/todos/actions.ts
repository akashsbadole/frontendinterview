"use server";

import { revalidatePath } from "next/cache";

export async function addTodo(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("Title is required");

  await saveTodo(title);
  revalidatePath("/todos");
}

async function saveTodo(title: string) {
  // Replace this demo persistence boundary with an authenticated database call.
  void title;
}
