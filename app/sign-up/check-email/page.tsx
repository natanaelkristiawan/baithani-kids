import Link from "next/link";
import { ArrowLeft, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Screen } from "@/components/site/screen";

export default async function CheckEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  return (
    <Screen>
      <header className="flex items-center px-5 pt-6 pb-3">
        <Button
          asChild
          variant="ghost"
          size="icon"
          className="size-11 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
        >
          <Link href="/sign-up" aria-label="Back to Create Account">
            <ArrowLeft className="size-[22px]" aria-hidden="true" />
          </Link>
        </Button>
      </header>

      <main className="flex flex-1 flex-col justify-center gap-5 px-5 pb-8">
        <section className="flex flex-col items-center gap-3 text-center">
          <div className="flex size-16 items-center justify-center rounded-xl bg-pastel-mint text-deep-indigo shadow-soft">
            <MailCheck className="size-8" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-headline-lg text-deep-indigo">
              Thank you for registering!
            </h1>
            <p className="text-pretty text-body-md text-muted-slate">
              Check your email to activate your account.
            </p>
          </div>
        </section>

        <article className="flex flex-col gap-3 rounded-xl bg-soft-lavender p-5 shadow-soft">
          <p className="text-body-md text-deep-indigo">
            We sent an activation link
            {email ? (
              <>
                {" "}
                to <span className="font-semibold">{email}</span>
              </>
            ) : null}
            . Open it, tap <span className="font-semibold">Activate my account</span>,
            then sign in.
          </p>
          <p className="text-body-sm text-muted-slate">
            The link works once and expires in 24 hours. If you cannot find the
            email, check your spam folder.
          </p>
        </article>

        <Button
          asChild
          className="w-full rounded-full bg-light-primary px-6 py-3 text-label-lg text-light-on-primary shadow-soft hover:bg-light-primary/90"
        >
          <Link href="/sign-in">Back to Sign In</Link>
        </Button>
      </main>
    </Screen>
  );
}
