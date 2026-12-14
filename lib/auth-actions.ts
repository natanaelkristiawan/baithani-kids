"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { SchoolClass } from "@/lib/data";
import { sendActivationEmail } from "@/lib/email";
import { createAdminClient } from "@/lib/supabase/admin";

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
  if (error?.message.toLowerCase().includes("email not confirmed")) {
    return { error: "Activate your account from the email we sent, then sign in." };
  }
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

  const activationEnabled = process.env.EMAIL_ACTIVATION_ENABLED === "true";
  const admin = createAdminClient();
  const { data: created, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: !activationEnabled,
    user_metadata: { name, role, class: className },
  });
  if (error || !created.user) {
    const duplicate = error?.message.toLowerCase().includes("already");
    return {
      error: duplicate
        ? "That email is already registered. Sign in or use another email."
        : "Could not create the account. Please try again.",
    };
  }

  const userId = created.user.id;

  if (role === "parent") {
    const { error: profileError } = await admin
      .from("parents")
      .insert({ name, user_id: userId });
    if (profileError) {
      console.error("[signup] parent profile", profileError);
      await admin.auth.admin.deleteUser(userId);
      return { error: "Could not save the parent profile. Please try again." };
    }
  } else {
    const { data: last } = await admin
      .from("teachers")
      .select("sort")
      .order("sort", { ascending: false })
      .limit(1)
      .maybeSingle();

    const { error: profileError } = await admin.from("teachers").insert({
      name,
      user_id: userId,
      class: className,
      sort: (last?.sort ?? 0) + 1,
    });
    if (profileError) {
      console.error("[signup] teacher profile", profileError);
      await admin.auth.admin.deleteUser(userId);
      return { error: "Could not save the teacher profile. Please try again." };
    }
  }

  if (!activationEnabled) {
    const supabase = await createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (signInError) {
      return {
        error:
          "Account created, but sign-in failed. Please sign in manually.",
      };
    }
    redirect(role === "parent" ? "/parent" : "/dashboard");
  }

  const { data: activation, error: tokenError } = await admin
    .from("account_activations")
    .insert({ user_id: userId })
    .select("token")
    .single();
  if (tokenError || !activation) {
    console.error("[signup] activation token", tokenError);
    await admin.auth.admin.deleteUser(userId);
    return { error: "Could not create the activation link. Please try again." };
  }

  const headerStore = await headers();
  const appUrl = `${headerStore.get("x-forwarded-proto") ?? "http"}://${
    headerStore.get("host") ?? "localhost:3000"
  }`;

  const mail = await sendActivationEmail({
    to: email,
    name,
    role,
    url: `${appUrl}/activate/${activation.token}`,
  });
  if (mail.error) {
    await admin.auth.admin.deleteUser(userId);
    return { error: "Could not send the activation email. Please try again." };
  }

  redirect(`/sign-up/check-email?email=${encodeURIComponent(email)}`);
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/sign-in");
}
