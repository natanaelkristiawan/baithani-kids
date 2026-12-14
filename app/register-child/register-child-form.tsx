"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { ArrowLeft, Baby, Calendar, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Screen } from "@/components/site/screen";
import { Textarea } from "@/components/ui/textarea";
import { registerChildAction } from "./actions";
import { cn } from "@/lib/utils";

const classes = [
  { label: "Toddlers (3–5)", pastel: "bg-pastel-purple" },
  { label: "Primary (6–8)", pastel: "bg-pastel-mint" },
  { label: "Juniors (9–12)", pastel: "bg-pastel-yellow" },
];

export function RegisterChildForm() {
  const [selectedClass, setSelectedClass] = useState(classes[0].label);
  const [state, formAction, pending] = useActionState(registerChildAction, null);

  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-5 px-5 pt-6 pb-28">
        <header className="flex items-center gap-3">
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="size-11 shrink-0 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
          >
            <Link href="/parent" aria-label="Back to Parent Dashboard">
              <ArrowLeft className="size-[22px]" aria-hidden="true" />
            </Link>
          </Button>

          <h1 className="text-headline-lg text-deep-indigo">Register Your Child</h1>
        </header>

        <section aria-label="Child photo upload" className="flex flex-col items-center gap-2">
          <button
            type="button"
            aria-label="Upload child photo"
            className="relative flex size-24 items-center justify-center rounded-full bg-soft-lavender text-light-primary ring-2 ring-light-outline transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <Baby className="size-[42px]" aria-hidden="true" />
            <span className="absolute right-0 bottom-0 flex size-8 items-center justify-center rounded-full bg-light-primary text-light-on-primary shadow-soft ring-2 ring-light-surface">
              <Camera className="size-4" aria-hidden="true" />
            </span>
          </button>
          <span className="text-label-sm text-muted-slate">Tap to add photo</span>
        </section>

        <form
          id="register-child-form"
          action={formAction}
          className="flex flex-col gap-4"
        >
          <input type="hidden" name="className" value={selectedClass} />

          <div className="flex flex-col gap-1">
            <Label htmlFor="child-full-name" className="text-label-lg text-deep-indigo">
              Child&apos;s Full Name
            </Label>
            <Input
              id="child-full-name"
              name="name"
              type="text"
              required
              placeholder="Amara Putri"
              className="h-auto w-full rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </div>

          <div className="flex flex-col gap-1">
            <Label htmlFor="child-nickname" className="text-label-lg text-deep-indigo">
              Nickname
            </Label>
            <Input
              id="child-nickname"
              name="nickname"
              type="text"
              placeholder="Amara"
              className="h-auto w-full rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </div>

          <div className="flex flex-col gap-1">
            <Label htmlFor="child-dob" className="text-label-lg text-deep-indigo">
              Date of Birth
            </Label>
            <div className="relative flex items-center">
              <Input
                id="child-dob"
                name="dob"
                type="text"
                placeholder="DD / MM / YYYY"
                className="h-auto w-full rounded-xl border-0 bg-soft-lavender py-3 pr-12 pl-4 text-body-md text-deep-indigo placeholder:text-muted-slate tabular-nums focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
              />
              <Calendar
                className="pointer-events-none absolute right-4 size-5 text-muted-slate"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-label-lg text-deep-indigo">Class Selection</span>
            <div
              className="flex flex-wrap items-center gap-2"
              role="radiogroup"
              aria-label="Class Selection"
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

          <div className="flex flex-col gap-1">
            <Label htmlFor="child-notes" className="text-label-lg text-deep-indigo">
              Allergies or Special Notes{" "}
              <span className="text-body-sm text-muted-slate">(Optional)</span>
            </Label>
            <Textarea
              id="child-notes"
              name="notes"
              rows={3}
              placeholder="e.g., Peanut allergy, shy with new people"
              className="min-h-24 w-full resize-none rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </div>

          {state?.error ? (
            <p role="alert" className="text-body-sm text-destructive">
              {state.error}
            </p>
          ) : null}
        </form>
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md border-t border-light-outline bg-light-surface px-5 py-4 shadow-nav">
        <Button
          type="submit"
          form="register-child-form"
          disabled={pending}
          className="w-full rounded-full bg-light-primary px-6 py-3 text-label-lg text-light-on-primary shadow-soft hover:bg-light-primary/90"
        >
          {pending ? "Saving..." : "Save & Register Child"}
        </Button>
      </footer>
    </Screen>
  );
}
