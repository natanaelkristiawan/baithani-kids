"use server";

import { revalidatePath } from "next/cache";
import { saveAttendance as persistAttendance } from "@/lib/db";
import { requireTeacher } from "@/lib/auth";

export async function saveAttendance(presentIds: string[]) {
  const context = await requireTeacher();
  const error = await persistAttendance(presentIds, context.name);
  if (error) return { error };

  revalidatePath("/attendance");
  revalidatePath("/dashboard");
  revalidatePath("/parent");
  return {};
}
