import { Resend } from "resend";

// shortcut: NEXT_PUBLIC_SMTP holds the Resend key in this project; rename it to
// RESEND_API_KEY (server-only) before this repo is shared outside the team.
const apiKey = process.env.NEXT_PUBLIC_SMTP;
const from = process.env.RESEND_FROM ?? "Sunday School <onboarding@resend.dev>";

function template(name: string, role: "teacher" | "parent", url: string) {
  const goal =
    role === "teacher"
      ? "take attendance, add materi, and manage your class"
      : "register your child and follow their attendance and weekly materi";
  return `<!doctype html>
<html><body style="margin:0;background:#f4f3ff;font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#231f52">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:440px;background:#ffffff;border-radius:24px;padding:32px;box-shadow:0 4px 16px rgba(35,31,82,0.06)">
        <tr><td align="center" style="padding-bottom:16px">
          <div style="width:56px;height:56px;border-radius:16px;background:#a895ff;margin:0 auto 16px;font-size:28px;line-height:56px;text-align:center">🏫</div>
          <h1 style="margin:0;font-size:22px;line-height:28px">Activate your account</h1>
        </td></tr>
        <tr><td style="font-size:14px;line-height:22px;color:#6e6b8a;padding-bottom:8px">Hi ${name},</td></tr>
        <tr><td style="font-size:14px;line-height:22px;color:#6e6b8a;padding-bottom:24px">
          Thanks for registering for the Sunday School app. Tap the button below to activate your account, then sign in to ${goal}.
        </td></tr>
        <tr><td align="center" style="padding-bottom:24px">
          <a href="${url}" style="display:inline-block;background:#6344f5;color:#ffffff;text-decoration:none;font-weight:600;font-size:14px;padding:12px 24px;border-radius:9999px">Activate my account</a>
        </td></tr>
        <tr><td style="font-size:12px;line-height:18px;color:#6e6b8a;padding-bottom:16px">
          The link works once and expires in 24 hours. If the button does not work, copy this address into your browser:<br>
          <span style="color:#6344f5;word-break:break-all">${url}</span>
        </td></tr>
        <tr><td style="border-top:1px solid #d8d4f2;padding-top:16px;font-size:12px;line-height:18px;color:#6e6b8a">
          If you did not create this account, you can ignore this email.
        </td></tr>
      </table>
      <div style="font-size:12px;color:#6e6b8a;padding-top:16px">Sunday School • Every Sunday, 09:00 AM at Kids Hall</div>
    </td></tr>
  </table>
</body></html>`;
}

export async function sendActivationEmail({
  to,
  name,
  role,
  url,
}: {
  to: string;
  name: string;
  role: "teacher" | "parent";
  url: string;
}): Promise<{ error?: string }> {
  if (!apiKey) return { error: "Email service is not configured." };

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from,
    to,
    subject: "Activate your Sunday School account",
    html: template(name, role, url),
  });

  if (error) {
    console.error("[email] activation send failed", error);
    return { error: error.message };
  }
  console.info("[email] activation sent", data?.id);
  return {};
}
