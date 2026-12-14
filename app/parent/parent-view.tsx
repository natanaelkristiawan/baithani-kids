"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell, Check, ChevronRight, Hand, LogOut, Plus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/site/bottom-nav";
import { LessonArt } from "@/components/site/lesson-art";
import { Screen } from "@/components/site/screen";
import type { KidWithReport } from "@/lib/db";
import type { Lesson } from "@/lib/data";
import { signOutAction } from "@/lib/auth-actions";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function ParentView({
  parentName,
  parentAvatar,
  kids,
  recent,
}: {
  parentName: string;
  parentAvatar?: string;
  kids: KidWithReport[];
  recent: Lesson[];
}) {
  const [selectedId, setSelectedId] = useState(kids[0]?.id);
  const selected = kids.find((kid) => kid.id === selectedId) ?? kids[0];

  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-5 px-5 pt-6 pb-28">
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar className="size-12 shrink-0 ring-2 ring-soft-lavender">
              <AvatarImage src={parentAvatar} alt={parentName} />
              <AvatarFallback className="bg-soft-lavender text-deep-indigo">
                {initials(parentName)}
              </AvatarFallback>
            </Avatar>

            <div className="flex flex-col">
              <h1 className="flex items-center gap-1 text-headline-md text-deep-indigo">
                <span>Hi, {parentName.split(" ")[0]}!</span>
                <Hand className="size-[22px] text-light-primary" aria-hidden="true" />
              </h1>
              <p className="text-body-sm text-muted-slate">Parent Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              className="size-11 shrink-0 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
            >
              <Bell className="size-[22px]" aria-hidden="true" />
            </Button>
            <form action={signOutAction}>
              <Button
                type="submit"
                variant="ghost"
                size="icon"
                aria-label="Sign out"
                className="size-11 shrink-0 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
              >
                <LogOut className="size-[20px]" aria-hidden="true" />
              </Button>
            </form>
          </div>
        </header>

        <section aria-label="My Kids" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-title-lg text-deep-indigo">My Kids</h2>
            <Button
              asChild
              className="rounded-full bg-light-primary px-3 py-1 text-label-sm text-light-on-primary shadow-soft hover:bg-light-primary/90"
            >
              <Link href="/register-child">+ Register Child</Link>
            </Button>
          </div>

          <div className="no-scrollbar flex items-stretch gap-3 overflow-x-auto py-1">
            {kids.map((kid) => {
              const isSelected = kid.id === selected?.id;
              return (
                <button
                  key={kid.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(kid.id)}
                  className={cn(
                    "flex w-44 shrink-0 flex-col items-start gap-2 rounded-xl p-3 text-left shadow-soft transition-transform active:scale-95",
                    isSelected
                      ? "border-2 border-light-primary bg-soft-lavender"
                      : "border border-light-outline bg-light-surface",
                  )}
                >
                  <Avatar className="size-11 ring-2 ring-light-surface">
                    <AvatarImage src={kid.avatar} alt={kid.name} />
                    <AvatarFallback className="bg-soft-lavender text-deep-indigo">
                      {initials(kid.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex w-full flex-col gap-1">
                    <span className="text-title-md text-deep-indigo">{kid.name}</span>
                    <Badge
                      className={cn(
                        "self-start rounded-full px-2 py-1 text-label-sm text-deep-indigo tabular-nums",
                        isSelected ? "bg-light-surface" : "bg-soft-lavender",
                      )}
                    >
                      {kid.className}
                      {kid.age ? ` • ${kid.age} yrs` : ""}
                    </Badge>
                  </div>
                </button>
              );
            })}

            <Link
              href="/register-child"
              className="flex w-32 shrink-0 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-light-outline bg-light-surface p-3 text-muted-slate transition-transform active:scale-95"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-soft-lavender text-light-primary">
                <Plus className="size-[22px]" aria-hidden="true" />
              </span>
              <span className="text-label-sm text-deep-indigo">Add Child</span>
            </Link>
          </div>
        </section>

        {selected ? (
          <section aria-label="Kid's Attendance Report">
            <article className="flex w-full flex-col gap-4 rounded-xl bg-pastel-mint p-5 shadow-soft">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <h2 className="text-title-lg text-deep-indigo">
                    {selected.name}&apos;s Attendance Report
                  </h2>
                  <p className="text-body-sm text-deep-indigo tabular-nums">
                    {selected.report.total > 0
                      ? `${selected.report.present} of ${selected.report.total} Sundays Present`
                      : "No Sundays recorded yet"}
                  </p>
                </div>

                <Badge className="shrink-0 rounded-full bg-light-surface px-3 py-1 text-title-md text-deep-indigo tabular-nums shadow-soft">
                  {selected.report.total > 0
                    ? Math.round(
                        (selected.report.present / selected.report.total) * 100,
                      )
                    : 0}
                  %
                </Badge>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {selected.report.sundays.map((sunday) => (
                  <div key={sunday} className="flex flex-col items-center gap-1">
                    <span
                      className="flex size-9 items-center justify-center rounded-full bg-light-surface text-deep-indigo shadow-soft"
                      aria-label={`Present on ${sunday}`}
                    >
                      <Check className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span className="text-label-sm text-deep-indigo tabular-nums">
                      {sunday}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <Link href="/parent" className="text-label-sm text-deep-indigo">
                  View Full History →
                </Link>
              </div>
            </article>
          </section>
        ) : null}

        <section aria-label="Recent Materi" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-title-lg text-deep-indigo">Recent Materi</h2>
            <Link href="/materi" className="text-label-lg text-light-primary">
              See all
            </Link>
          </div>

          <ul className="flex flex-col gap-3">
            {recent.map((lesson, index) => (
              <li key={lesson.slug}>
                <Link
                  href={`/materi/${lesson.slug}`}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-light-outline bg-light-surface p-3 shadow-soft transition-transform active:scale-[0.98]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <LessonArt
                      pastel={lesson.pastel}
                      theme={lesson.theme}
                      className="size-16 rounded-md"
                      iconClassName="size-7"
                    />
                    <div className="flex min-w-0 flex-col gap-1">
                      <h3 className="text-title-md text-deep-indigo">{lesson.title}</h3>
                      <p className="text-body-sm text-muted-slate tabular-nums">
                        {lesson.verse} • {lesson.date.replace("Sun, ", "")}
                      </p>
                      <Badge
                        className={`self-start rounded-full px-2 py-1 text-label-sm text-deep-indigo ${
                          index === 0 ? "bg-pastel-yellow" : "bg-pastel-coral"
                        }`}
                      >
                        {index === 0 ? "Memory Verse Included" : "Activity Sheet"}
                      </Badge>
                    </div>
                  </div>

                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-soft-lavender text-deep-indigo">
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <BottomNav variant="parent" active="home" />
    </Screen>
  );
}
