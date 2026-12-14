"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { ArrowLeft, Church, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Screen } from "@/components/site/screen";
import { signUpAction } from "@/lib/auth-actions";
import { cn } from "@/lib/utils";

const classes = [
  { label: "Toddlers (3–5)", pastel: "bg-pastel-purple" },
  { label: "Primary (6–8)", pastel: "bg-pastel-mint" },
  { label: "Juniors (9–12)", pastel: "bg-pastel-yellow" },
];

export default function SignUpPage() {
  const [role, setRole] = useState<"teacher" | "parent">("parent");
  const [selectedClass, setSelectedClass] = useState(classes[0].label);
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction, pending] = useActionState(signUpAction, null);

  return (
    <Screen>
      <header className="flex items-center justify-between px-5 pt-6 pb-3">
        <Button
          asChild
          variant="ghost"
          size="icon"
          className="size-11 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
        >
          <Link href="/sign-in" aria-label="Back to Sign In">
            <ArrowLeft className="size-[22px]" aria-hidden="true" />
          </Link>
        </Button>
      </header>

      <main className="flex flex-1 flex-col justify-center gap-5 px-5 py-6">
        <section className="flex flex-col items-center gap-3 text-center">
          <div className="flex size-16 items-center justify-center rounded-xl bg-pastel-purple text-deep-indigo shadow-soft">
            <Church className="size-8" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-headline-lg text-deep-indigo">Create Account</h1>
            <p className="text-pretty text-body-md text-muted-slate">
              Join the Sunday School app as a teacher or a parent.
            </p>
          </div>
        </section>

        <div
          className="grid grid-cols-2 gap-1 rounded-full bg-soft-lavender p-1"
          role="tablist"
          aria-label="Account role"
        >
          {(["parent", "teacher"] as const).map((option) => (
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
          <input type="hidden" name="role" value={role} />
          <input type="hidden" name="className" value={selectedClass} />

          <div className="flex flex-col gap-1">
            <Label htmlFor="signup-name" className="text-label-lg text-deep-indigo">
              Full Name
            </Label>
            <Input
              id="signup-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Sarah Wijaya"
              className="h-auto w-full rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </div>

          <div className="flex flex-col gap-1">
            <Label htmlFor="signup-email" className="text-label-lg text-deep-indigo">
              Email
            </Label>
            <Input
              id="signup-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="sarah@sundaychurch.org"
              className="h-auto w-full rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </div>

          <div className="flex flex-col gap-1">
            <Label htmlFor="signup-password" className="text-label-lg text-deep-indigo">
              Password
            </Label>
            <div className="relative flex items-center">
              <Input
                id="signup-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                minLength={6}
                placeholder="At least 6 characters"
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

          {role === "teacher" ? (
            <div className="flex flex-col gap-2">
              <span className="text-label-lg text-deep-indigo">Teaching Class</span>
              <div
                className="flex flex-wrap items-center gap-2"
                role="radiogroup"
                aria-label="Teaching Class"
              >
                {classes.map((option) => {
                  const isSelected = option.label === selectedClass;
                  return (
                    <button
                      key={option.label}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedClass(option.label)}
                      className={cn(
                        "rounded-full border-2 px-4 py-2 text-label-sm text-deep-indigo tabular-nums transition-colors",
                        option.pastel,
                        isSelected ? "border-light-primary" : "border-transparent",
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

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
            {pending ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <div className="text-center">
          <Link href="/sign-in" className="text-label-lg text-light-primary">
            Already have an account? Sign in
          </Link>
        </div>
      </main>
    </Screen>
  );
}
