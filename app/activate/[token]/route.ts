import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params;
  const admin = createAdminClient();

  const { data: activation } = await admin
    .from("account_activations")
    .select("user_id, expires_at, used_at")
    .eq("token", token)
    .maybeSingle();

  if (
    !activation ||
    activation.used_at ||
    new Date(activation.expires_at).getTime() < Date.now()
  ) {
    return NextResponse.redirect(new URL("/sign-in?activation=invalid", request.url));
  }

  const { data: userData } = await admin.auth.admin.getUserById(activation.user_id);
  const { error } = await admin.auth.admin.updateUserById(activation.user_id, {
    email_confirm: true,
  });
  if (error) {
    return NextResponse.redirect(new URL("/sign-in?activation=invalid", request.url));
  }

  await admin
    .from("account_activations")
    .update({ used_at: new Date().toISOString() })
    .eq("token", token);

  const email = userData.user?.email ?? "";
  const target = new URL("/sign-in", request.url);
  target.searchParams.set("activated", "1");
  if (email) target.searchParams.set("email", email);
  return NextResponse.redirect(target);
}
