"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { ArrowLeft, BookOpenText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Screen } from "@/components/site/screen";
import { Textarea } from "@/components/ui/textarea";
import { createMateriAction } from "./actions";
import { cn } from "@/lib/utils";

const themes = ["Courage", "Obedience", "Kindness", "Joy"];

const colors = [
  { key: "purple", label: "Purple", pastel: "bg-pastel-purple" },
  { key: "mint", label: "Mint", pastel: "bg-pastel-mint" },
  { key: "coral", label: "Coral", pastel: "bg-pastel-coral" },
  { key: "yellow", label: "Yellow", pastel: "bg-pastel-yellow" },
];

export function MateriForm() {
  const [theme, setTheme] = useState(themes[0]);
  const [pastel, setPastel] = useState(colors[0].key);
  const [featured, setFeatured] = useState(false);
  const [state, formAction, pending] = useActionState(createMateriAction, null);

  return (
    <Screen>
      <header className="flex items-center gap-3 px-5 pt-6 pb-2">
        <Button
          asChild
          variant="ghost"
          size="icon"
          className="size-11 shrink-0 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
        >
          <Link href="/materi" aria-label="Back to Materi">
            <ArrowLeft className="size-[22px]" aria-hidden="true" />
          </Link>
        </Button>
        <h1 className="text-headline-lg text-deep-indigo">Add Materi</h1>
      </header>

      <main className="flex flex-1 flex-col gap-5 px-5 pt-3 pb-28">
        <form id="materi-form" action={formAction} className="flex flex-col gap-4">
          <input type="hidden" name="theme" value={theme} />
          <input type="hidden" name="pastel" value={pastel} />
          <input type="hidden" name="featured" value={featured ? "on" : ""} />

          <div className="flex flex-col gap-1">
            <Label htmlFor="materi-title" className="text-label-lg text-deep-indigo">
              Lesson Title
            </Label>
            <Input
              id="materi-title"
              name="title"
              required
              placeholder="David and Goliath"
              className="h-auto w-full rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </div>

          <div className="flex flex-col gap-1">
            <Label htmlFor="materi-reference" className="text-label-lg text-deep-indigo">
              Bible Reference
            </Label>
            <Input
              id="materi-reference"
              name="reference"
              required
              placeholder="1 Samuel 17:1–50"
              className="h-auto w-full rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <Label htmlFor="materi-date" className="text-label-lg text-deep-indigo">
                Sunday
              </Label>
              <Input
                id="materi-date"
                name="date"
                type="date"
                required
                className="h-auto w-full rounded-xl border-0 bg-soft-lavender px-3 py-3 text-body-md text-deep-indigo tabular-nums focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="materi-tag" className="text-label-lg text-deep-indigo">
                Class
              </Label>
              <Input
                id="materi-tag"
                name="tag"
                defaultValue="All Classes"
                className="h-auto w-full rounded-xl border-0 bg-soft-lavender px-3 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-label-lg text-deep-indigo">Theme</span>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Theme">
              {themes.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={theme === option}
                  onClick={() => setTheme(option)}
                  className={cn(
                    "rounded-full border-2 bg-soft-lavender px-4 py-2 text-label-sm text-deep-indigo transition-colors",
                    theme === option ? "border-light-primary" : "border-transparent",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-label-lg text-deep-indigo">Card Color</span>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Card color">
              {colors.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  role="radio"
                  aria-checked={pastel === option.key}
                  onClick={() => setPastel(option.key)}
                  className={cn(
                    "flex items-center gap-2 rounded-full border-2 py-2 pr-4 pl-2 text-label-sm text-deep-indigo transition-colors",
                    option.pastel,
                    pastel === option.key ? "border-light-primary" : "border-transparent",
                  )}
                >
                  <span className="flex size-6 items-center justify-center rounded-full bg-light-surface/80 text-deep-indigo">
                    <BookOpenText className="size-3.5" aria-hidden="true" />
                  </span>
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <Label htmlFor="materi-summary" className="text-label-lg text-deep-indigo">
              Lesson Summary
            </Label>
            <Textarea
              id="materi-summary"
              name="summary"
              required
              rows={5}
              placeholder={"Tell the story in a few sentences.\n\nLeave a blank line between paragraphs."}
              className="min-h-32 w-full resize-none rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
            <span className="text-label-sm text-muted-slate">
              Separate paragraphs with a blank line.
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <Label htmlFor="materi-memory" className="text-label-lg text-deep-indigo">
              Memory Verse
            </Label>
            <Textarea
              id="materi-memory"
              name="memoryVerse"
              required
              rows={3}
              placeholder={'"The Lord is my strength and my shield." — Psalm 28:7'}
              className="min-h-20 w-full resize-none rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </div>

          <div className="flex flex-col gap-1">
            <Label htmlFor="materi-memory-ref" className="text-label-lg text-deep-indigo">
              Memory Verse Reference{" "}
              <span className="text-body-sm text-muted-slate">(Optional)</span>
            </Label>
            <Input
              id="materi-memory-ref"
              name="memoryRef"
              placeholder="Psalm 28:7"
              className="h-auto w-full rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </div>

          <div className="flex flex-col gap-1">
            <Label htmlFor="materi-attachment" className="text-label-lg text-deep-indigo">
              Attachment{" "}
              <span className="text-body-sm text-muted-slate">(Optional)</span>
            </Label>
            <Input
              id="materi-attachment"
              name="attachmentName"
              placeholder="Coloring & Activity Sheet.pdf"
              className="h-auto w-full rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
            <Input
              name="attachmentSize"
              aria-label="Attachment size"
              placeholder="1.2 MB"
              className="h-auto w-full rounded-xl border-0 bg-soft-lavender px-4 py-3 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </div>

          <label className="flex items-center justify-between gap-3 rounded-xl bg-soft-lavender px-4 py-3">
            <span className="flex flex-col">
              <span className="text-label-lg text-deep-indigo">
                Use as this Sunday&apos;s materi
              </span>
              <span className="text-label-sm text-muted-slate">
                Replaces the featured card on Materi.
              </span>
            </span>
            <input
              type="checkbox"
              checked={featured}
              onChange={(event) => setFeatured(event.target.checked)}
              className="size-5 shrink-0 accent-light-primary"
            />
          </label>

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
          form="materi-form"
          disabled={pending}
          className="w-full rounded-full bg-light-primary px-6 py-3 text-label-lg text-light-on-primary shadow-soft hover:bg-light-primary/90"
        >
          {pending ? "Saving..." : "Save Materi"}
        </Button>
      </footer>
    </Screen>
  );
}
