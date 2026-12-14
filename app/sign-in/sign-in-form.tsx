"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import {
  ArrowLeft,
  Church,
  CircleAlert,
  CircleCheck,
  Eye,
  EyeOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Screen } from "@/components/site/screen";
import { signInAction } from "@/lib/auth-actions";
import { cn } from "@/lib/utils";

export function SignInForm({
  initialEmail,
  notice,
}: {
  initialEmail?: string;
  notice?: "activated" | "invalid";
}) {
  const [role, setRole] = useState<"teacher" | "parent">("teacher");
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction, pending] = useActionState(signInAction, null);

  return (
    <Screen>
      <header className="flex items-center justify-between px-5 pt-6 pb-3">
        <Button
          asChild
          variant="ghost"
          size="icon"
          className="size-11 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
        >
          <Link href="/" aria-label="Back to Public Home">
            <ArrowLeft className="size-[22px]" aria-hidden="true" />
          </Link>
        </Button>
      </header>

      <main className="flex flex-1 flex-col justify-center gap-5 px-5 pb-6">
        <section className="flex flex-col items-center gap-3 text-center">
          <div className="flex size-16 items-center justify-center rounded-xl bg-pastel-purple text-deep-indigo shadow-soft">
            <Church className="size-8" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-1">
            <h1 className="text-headline-lg text-deep-indigo">Welcome Back!</h1>
            <p className="text-pretty text-body-md text-muted-slate">
              Sign in to manage classes or check your child&apos;s updates.
            </p>
          </div>
        </section>

        {notice === "activated" ? (
          <div className="flex items-start gap-2 rounded-xl bg-pastel-mint px-4 py-3 text-body-sm text-deep-indigo">
            <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>Your account is active. Sign in to continue.</span>
          </div>
        ) : null}

        {notice === "invalid" ? (
          <div className="flex items-start gap-2 rounded-xl bg-pastel-coral px-4 py-3 text-body-sm text-deep-indigo">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              That activation link is invalid or expired. Register again to get a
              new one.
            </span>
          </div>
        ) : null}

        <div
          className="grid grid-cols-2 gap-1 rounded-full bg-soft-lavender p-1"
          role="tablist"
          aria-label="Account role"
        >
          {(["teacher", "parent"] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={role === option}
              onClick={() => setRole(option)}
              className={cn(
                "rounded-full py-2 text-label-lg capitalize transition-colors",
                role === option
                  ? "bg-light-surface text-deep-indigo shadow-soft"
                  : "bg-transparent text-muted-slate",
              )}
            >
              {option}
            </button>
          ))}
        </div>

        <form action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <Label htmlFor="signin-email" className="text-label-lg text-deep-indigo">
              Email
            </Label>
            <Input
              id="signin-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              defaultValue={initialEmail}
              placeholder="sarah@sundaychurch.org"
              className="h-auto w-full rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="signin-password" className="text-label-lg text-deep-indigo">
                Password
              </Label>
              <Link href="/sign-in" className="text-label-sm text-light-primary">
                Forgot password?
              </Link>
            </div>
            <div className="relative flex items-center">
              <Input
                id="signin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                className="h-auto w-full rounded-xl border-0 bg-soft-lavender py-3 pr-12 pl-4 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((visible) => !visible)}
                className="absolute right-3 size-9 rounded-full text-muted-slate hover:bg-transparent"
              >
                {showPassword ? (
                  <EyeOff className="size-5" aria-hidden="true" />
                ) : (
                  <Eye className="size-5" aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>

          {state?.error ? (
            <p role="alert" className="text-body-sm text-destructive">
              {state.error}
            </p>
          ) : null}

          <Button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-light-primary px-6 py-3 text-label-lg text-light-on-primary shadow-soft hover:bg-light-primary/90"
          >
            {pending ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="flex flex-col items-center gap-2 text-center">
          <Link href="/sign-up" className="text-label-lg text-light-primary">
            New here? Create an account
          </Link>
          <Link href="/" className="text-label-lg text-light-primary">
            Continue as Guest
          </Link>
        </div>
      </main>
    </Screen>
  );
}
