"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FilterPills } from "@/components/site/filter-pills";
import { Screen } from "@/components/site/screen";
import { SERVICE_DATE_LABEL } from "@/lib/config";
import type { Kid } from "@/lib/data";
import { saveAttendance } from "./actions";
import { cn } from "@/lib/utils";

const filters = ["All", "Toddlers", "Primary", "Juniors"];

export function AttendanceView({
  kids,
  initialPresent,
}: {
  kids: Kid[];
  initialPresent: string[];
}) {
  const [activeClass, setActiveClass] = useState("All");
  const [query, setQuery] = useState("");
  const [present, setPresent] = useState<string[]>(initialPresent);
  const [pending, startTransition] = useTransition();

  const visible = kids.filter(
    (kid) =>
      (activeClass === "All" || kid.className === activeClass) &&
      kid.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  function toggle(kidId: string) {
    setPresent((current) =>
      current.includes(kidId)
        ? current.filter((id) => id !== kidId)
        : [...current, kidId],
    );
  }

  function handleSave() {
    startTransition(async () => {
      const result = await saveAttendance(present);
      if (result.error) {
        toast.error("Attendance not saved", { description: result.error });
        return;
      }
      toast.success(`Attendance saved (${present.length} present)`);
    });
  }

  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-4 px-5 pt-6 pb-28">
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="size-11 shrink-0 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
            >
              <Link href="/dashboard" aria-label="Back to Home">
                <ArrowLeft className="size-[22px]" aria-hidden="true" />
              </Link>
            </Button>
            <h1 className="text-headline-lg text-deep-indigo">Attendance</h1>
          </div>

          <Badge className="shrink-0 rounded-full bg-soft-lavender px-3 py-1 text-label-sm text-deep-indigo tabular-nums">
            {SERVICE_DATE_LABEL}
          </Badge>
        </header>

        <section aria-label="Filter by class">
          <FilterPills
            options={filters}
            value={activeClass}
            onChange={setActiveClass}
            activeClassName="bg-deep-indigo text-light-surface"
          />
        </section>

        <section aria-label="Search kids">
          <label className="relative flex w-full items-center">
            <Search
              className="pointer-events-none absolute left-4 size-5 text-muted-slate"
              aria-hidden="true"
            />
            <Input
              type="search"
              placeholder="Search kid's name..."
              aria-label="Search kid's name"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-auto w-full rounded-full border-0 bg-soft-lavender py-3 pr-4 pl-12 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </label>
        </section>

        <section aria-label="Kids check-in list">
          <ul className="flex flex-col gap-3">
            {visible.map((kid) => {
              const isPresent = present.includes(kid.id);
              return (
                <li key={kid.id}>
                  <article className="flex w-full items-center justify-between gap-3 rounded-xl border border-light-outline bg-light-surface p-3 shadow-soft">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar className="size-12 shrink-0 ring-2 ring-soft-lavender">
                        <AvatarImage src={kid.avatar} alt={kid.name} />
                        <AvatarFallback className="bg-soft-lavender text-deep-indigo">
                          {kid.name
                            .split(" ")
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex min-w-0 flex-col">
                        <h2 className="text-title-md text-deep-indigo">{kid.name}</h2>
                        <p className="text-body-sm text-muted-slate">
                          {kid.className}
                          {kid.age ? ` • ${kid.age} yrs` : ""}
                        </p>
                      </div>
                    </div>
                    <Button
                      type="button"
                      aria-pressed={isPresent}
                      onClick={() => toggle(kid.id)}
                      className={cn(
                        "shrink-0 rounded-full px-4 py-2 text-label-lg transition-transform active:scale-95",
                        isPresent
                          ? "bg-pastel-mint text-deep-indigo hover:bg-pastel-mint/90"
                          : "bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/90",
                      )}
                    >
                      {isPresent ? "Present ✓" : "Mark"}
                    </Button>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md border-t border-light-outline bg-light-surface px-5 py-4 shadow-nav">
        <Button
          type="button"
          onClick={handleSave}
          disabled={pending}
          className="w-full rounded-full bg-light-primary px-6 py-3 text-label-lg text-light-on-primary hover:bg-light-primary/90"
        >
          <span className="tabular-nums">
            {pending
              ? "Saving..."
              : `Save Attendance (${present.length} Present)`}
          </span>
        </Button>
      </footer>
    </Screen>
  );
}
