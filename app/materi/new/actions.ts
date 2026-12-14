"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireTeacher } from "@/lib/auth";

const pastels: Record<string, string> = {
  purple: "bg-pastel-purple",
  mint: "bg-pastel-mint",
  coral: "bg-pastel-coral",
  yellow: "bg-pastel-yellow",
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return null;
  const weekday = date.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
  const month = date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
  const day = String(date.getUTCDate());
  return {
    dateLabel: `${weekday}, ${day} ${month}`,
    month: month.toUpperCase(),
    day,
  };
}

export async function createMateriAction(
  _previous: { error?: string } | null,
  formData: FormData,
) {
  await requireTeacher();

  const title = String(formData.get("title") ?? "").trim();
  const reference = String(formData.get("reference") ?? "").trim();
  const date = String(formData.get("date") ?? "").trim();
  const tag = String(formData.get("tag") ?? "").trim() || "All Classes";
  const theme = String(formData.get("theme") ?? "").trim() || "Courage";
  const pastel = pastels[String(formData.get("pastel"))] ?? "bg-pastel-purple";
  const summaryText = String(formData.get("summary") ?? "").trim();
  const memoryVerse = String(formData.get("memoryVerse") ?? "").trim();
  const memoryRef = String(formData.get("memoryRef") ?? "").trim();
  const attachmentName = String(formData.get("attachmentName") ?? "").trim();
  const attachmentSize = String(formData.get("attachmentSize") ?? "").trim();
  const featured = formData.get("featured") === "on";

  if (!title) return { error: "Give the lesson a title." };
  if (!reference) return { error: "Add the Bible reference, e.g. 1 Samuel 17:1–50." };
  if (!date) return { error: "Pick the Sunday date." };
  if (!summaryText) return { error: "Write a short lesson summary." };
  if (!memoryVerse) return { error: "Add the memory verse." };

  const formatted = formatDate(date);
  if (!formatted) return { error: "That date is not valid." };

  const supabase = await createClient();

  const base = slugify(title) || "materi";
  let slug = base;
  for (let suffix = 2; ; suffix += 1) {
    const { data: existing } = await supabase
      .from("lessons")
      .select("slug")
      .eq("slug", slug)
      .maybeSingle();
    if (!existing) break;
    slug = `${base}-${suffix}`;
  }

  const { data: last } = await supabase
    .from("lessons")
    .select("sort")
    .order("sort", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (featured) {
    await supabase.from("lessons").update({ is_featured: false }).eq("is_featured", true);
  }

  const { error } = await supabase.from("lessons").insert({
    slug,
    title,
    reference,
    verse: reference.split(":")[0].trim(),
    date_label: formatted.dateLabel,
    tag,
    month: formatted.month,
    day: formatted.day,
    pastel,
    theme,
    summary: summaryText
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean),
    memory_verse: memoryVerse,
    memory_ref: memoryRef || null,
    attachment_name: attachmentName || null,
    attachment_size: attachmentName ? attachmentSize || null : null,
    is_featured: featured,
    sort: (last?.sort ?? 0) + 1,
  });

  if (error) {
    console.error("[materi] create", error);
    return { error: "Could not save the materi. Please try again." };
  }

  revalidatePath("/materi");
  revalidatePath("/dashboard");
  revalidatePath("/parent");
  revalidatePath("/");
  redirect(`/materi/${slug}`);
}
