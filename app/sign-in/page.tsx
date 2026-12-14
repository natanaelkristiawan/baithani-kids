import { SignInForm } from "./sign-in-form";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ activated?: string; activation?: string; email?: string }>;
}) {
  const { activated, activation, email } = await searchParams;
  return (
    <SignInForm
      initialEmail={email}
      notice={
        activated === "1"
          ? "activated"
          : activation === "invalid"
            ? "invalid"
            : undefined
      }
    />
  );
}
