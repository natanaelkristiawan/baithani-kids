import { Resend } from "resend";

// shortcut: NEXT_PUBLIC_SMTP holds the Resend key in this project; rename it to
// RESEND_API_KEY (server-only) before this repo is shared outside the team.
const apiKey = process.env.NEXT_PUBLIC_SMTP;
const from = process.env.RESEND_FROM ?? "Sunday School <onboarding@resend.dev>";

const copy = {
  teacher: {
    headline: "Your teacher account is active",
    body: "You can now take attendance, add materi, and manage your class from the Sunday School app.",
    cta: "Open the teacher dashboard",
  },
  parent: {
    headline: "Your parent account is active",
    body: "You can now register your child and follow their attendance and weekly materi from the Sunday School app.",
    cta: "Open the parent dashboard",
  },
};

function template(name: string, role: "teacher" | "parent", url: string) {
  const { headline, body, cta } = copy[role];
  return `<!doctype html>
<html><body style="margin:0;background:#f4f3ff;font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#231f52">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:440px;background:#ffffff;border-radius:24px;padding:32px;box-shadow:0 4px 16px rgba(35,31,82,0.06)">
        <tr><td align="center" style="padding-bottom:16px">
          <div style="width:56px;height:56px;border-radius:16px;background:#a895ff;margin:0 auto 16px;font-size:28px;line-height:56px;text-align:center">🏫</div>
          <h1 style="margin:0;font-size:22px;line-height:28px">${headline}</h1>
        </td></tr>
        <tr><td style="font-size:14px;line-height:22px;color:#6e6b8a;padding-bottom:8px">Hi ${name},</td></tr>
        <tr><td style="font-size:14px;line-height:22px;color:#6e6b8a;padding-bottom:24px">${body}</td></tr>
        <tr><td align="center" style="padding-bottom:24px">
          <a href="${url}" style="display:inline-block;background:#6344f5;color:#ffffff;text-decoration:none;font-weight:600;font-size:14px;padding:12px 24px;border-radius:9999px">${cta}</a>
        </td></tr>
        <tr><td style="border-top:1px solid #d8d4f2;padding-top:16px;font-size:12px;line-height:18px;color:#6e6b8a">
          You received this email because an account was created with this address. If it was not you, reply to this message.
        </td></tr>
      </table>
      <div style="font-size:12px;color:#6e6b8a;padding-top:16px">Sunday School • Every Sunday, 09:00 AM at Kids Hall</div>
    </td></tr>
  </table>
</body></html>`;
}

export async function sendAccountActivatedEmail({
  to,
  name,
  role,
  appUrl,
}: {
  to: string;
  name: string;
  role: "teacher" | "parent";
  appUrl: string;
}) {
  if (!apiKey) {
    console.warn("[email] NEXT_PUBLIC_SMTP is not set; skipping activation email");
    return;
  }

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from,
    to,
    subject:
      role === "teacher"
        ? "Your Sunday School teacher account is active"
        : "Your Sunday School parent account is active",
    html: template(name, role, `${appUrl}/sign-in`),
  });

  if (error) {
    console.error("[email] activation send failed", error);
    return;
  }
  console.info("[email] activation sent", data?.id);
}
