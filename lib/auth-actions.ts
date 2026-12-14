"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { SchoolClass } from "@/lib/data";
import { sendAccountActivatedEmail } from "@/lib/email";

const classByLabel: Record<string, SchoolClass> = {
  "Toddlers (3–5)": "Toddlers",
  "Primary (6–8)": "Primary",
  "Juniors (9–12)": "Juniors",
};

export async function signInAction(
  _previous: { error?: string } | null,
  formData: FormData,
) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error || !data.user) return { error: "Incorrect email or password." };

  const [parent, teacher] = await Promise.all([
    supabase.from("parents").select("id").eq("user_id", data.user.id).maybeSingle(),
    supabase.from("teachers").select("id").eq("user_id", data.user.id).maybeSingle(),
  ]);

  if (parent.data) redirect("/parent");
  if (teacher.data) redirect("/dashboard");

  await supabase.auth.signOut();
  return { error: "This account has no class profile. Please register again." };
}

export async function signUpAction(
  _previous: { error?: string } | null,
  formData: FormData,
) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const role = String(formData.get("role") ?? "parent") === "teacher" ? "teacher" : "parent";
  const className = classByLabel[String(formData.get("className"))] ?? "Toddlers";

  if (!name) return { error: "Enter your full name." };
  if (!email.includes("@")) return { error: "Enter a valid email address." };
  if (password.length < 6) return { error: "Use at least 6 characters for the password." };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return { error: error.message };
  if (!data.user) return { error: "Could not create the account. Please try again." };
  if (!data.session) {
    return { error: "Check your email to confirm the account, then sign in." };
  }

  const headerStore = await headers();
  const appUrl = `${headerStore.get("x-forwarded-proto") ?? "http"}://${
    headerStore.get("host") ?? "localhost:3000"
  }`;

  if (role === "parent") {
    const { error: profileError } = await supabase
      .from("parents")
      .insert({ name, user_id: data.user.id });
    if (profileError) {
      console.error("[signup] parent profile", profileError);
      await supabase.auth.signOut();
      return { error: "Could not save the parent profile. Please try again." };
    }
    await sendAccountActivatedEmail({
      to: email,
      name,
      role: "parent",
      appUrl,
    });
    redirect("/parent");
  }

  const { data: last } = await supabase
    .from("teachers")
    .select("sort")
    .order("sort", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error: profileError } = await supabase.from("teachers").insert({
    name,
    user_id: data.user.id,
    class: className,
    sort: (last?.sort ?? 0) + 1,
  });
  if (profileError) {
    console.error("[signup] teacher profile", profileError);
    await supabase.auth.signOut();
    return { error: "Could not save the teacher profile. Please try again." };
  }
  await sendAccountActivatedEmail({
    to: email,
    name,
    role: "teacher",
    appUrl,
  });
  redirect("/dashboard");
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/sign-in");
}
