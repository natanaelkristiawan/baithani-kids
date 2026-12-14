import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Role = "teacher" | "parent";

export type AuthContext = {
  userId: string;
  email: string | undefined;
  role: Role | null;
  name: string;
  avatar?: string;
  parentId?: string;
  teacherId?: string;
};

export const getAuthContext = cache(async (): Promise<AuthContext | null> => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const [parentResult, teacherResult] = await Promise.all([
    supabase
      .from("parents")
      .select("id, name, avatar_url")
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase
      .from("teachers")
      .select("id, name, avatar_url")
      .eq("user_id", user.id)
      .maybeSingle(),
  ]);

  const parent = parentResult.data;
  const teacher = teacherResult.data;

  if (parent) {
    return {
      userId: user.id,
      email: user.email,
      role: "parent",
      name: parent.name,
      avatar: parent.avatar_url ?? undefined,
      parentId: parent.id,
    };
  }
  if (teacher) {
    return {
      userId: user.id,
      email: user.email,
      role: "teacher",
      name: teacher.name,
      avatar: teacher.avatar_url ?? undefined,
      teacherId: teacher.id,
    };
  }
  return {
    userId: user.id,
    email: user.email,
    role: null,
    name: user.email ?? "Friend",
  };
});

export async function requireTeacher() {
  const context = await getAuthContext();
  if (!context) redirect("/sign-in");
  if (context.role !== "teacher") {
    redirect(context.role === "parent" ? "/parent" : "/sign-up");
  }
  return context;
}

export async function requireParent() {
  const context = await getAuthContext();
  if (!context) redirect("/sign-in");
  if (context.role !== "parent") {
    redirect(context.role === "teacher" ? "/dashboard" : "/sign-up");
  }
  return context;
}
