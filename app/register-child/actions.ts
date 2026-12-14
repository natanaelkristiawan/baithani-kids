"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { registerChild } from "@/lib/db";
import { requireParent } from "@/lib/auth";
import type { SchoolClass } from "@/lib/data";

const classByLabel: Record<string, SchoolClass> = {
  "Toddlers (3–5)": "Toddlers",
  "Primary (6–8)": "Primary",
  "Juniors (9–12)": "Juniors",
};

function parseBirthDate(value: string) {
  const match = value.trim().match(/^(\d{1,2})\s*[/\-.]\s*(\d{1,2})\s*[/\-.]\s*(\d{4})$/);
  if (!match) return { birthDate: null, age: null };
  const [, day, month, year] = match.map(Number) as unknown as number[];
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCDate() !== day ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCFullYear() !== year
  ) {
    return { birthDate: null, age: null };
  }
  const today = new Date("2026-12-14T00:00:00Z");
  let age = today.getUTCFullYear() - year;
  const beforeBirthday =
    today.getUTCMonth() < month - 1 ||
    (today.getUTCMonth() === month - 1 && today.getUTCDate() < day);
  if (beforeBirthday) age -= 1;
  return { birthDate: date.toISOString().slice(0, 10), age };
}

export async function registerChildAction(
  _previous: { error?: string } | null,
  formData: FormData,
) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Child's name is required." };

  const { birthDate, age } = parseBirthDate(String(formData.get("dob") ?? ""));
  const className =
    classByLabel[String(formData.get("className"))] ?? "Toddlers";

  const context = await requireParent();
  const error = await registerChild(
    {
      name,
      nickname: String(formData.get("nickname") ?? "").trim(),
      birthDate,
      age,
      className,
      notes: String(formData.get("notes") ?? "").trim(),
    },
    context.parentId!,
  );
  if (error) {
    console.error("[register] child", error);
    return { error: "Could not save the child. Please try again." };
  }

  revalidatePath("/kids");
  revalidatePath("/attendance");
  revalidatePath("/dashboard");
  revalidatePath("/parent");
  redirect("/parent");
}
