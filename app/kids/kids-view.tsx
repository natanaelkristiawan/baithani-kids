"use client";

import Link from "next/link";
import { useState } from "react";
import { MessageCircle, Phone, Plus, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BottomNav } from "@/components/site/bottom-nav";
import { FilterPills } from "@/components/site/filter-pills";
import { Screen } from "@/components/site/screen";
import type { Kid } from "@/lib/data";

const filters = ["All Classes", "Toddlers", "Primary", "Juniors"];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function KidsView({ kids }: { kids: Kid[] }) {
  const [activeClass, setActiveClass] = useState("All Classes");
  const [query, setQuery] = useState("");

  const visible = kids.filter((kid) => {
    const matchesClass =
      activeClass === "All Classes" || kid.className === activeClass;
    const haystack = `${kid.name} ${kid.parentName}`.toLowerCase();
    return matchesClass && haystack.includes(query.trim().toLowerCase());
  });

  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-4 px-5 pt-6 pb-28">
        <header className="flex items-center justify-between gap-3">
          <h1 className="text-headline-lg text-deep-indigo">Kids &amp; Parents</h1>

          <Button
            asChild
            size="icon"
            className="size-11 shrink-0 rounded-full bg-light-primary text-light-on-primary shadow-soft hover:bg-light-primary/90"
          >
            <Link href="/register-child" aria-label="Add a new child">
              <Plus className="size-6" aria-hidden="true" />
            </Link>
          </Button>
        </header>

        <section aria-label="Search and filter directory" className="flex flex-col gap-3">
          <label className="relative flex w-full items-center">
            <Search
              className="pointer-events-none absolute left-4 size-5 text-muted-slate"
              aria-hidden="true"
            />
            <Input
              type="search"
              placeholder="Search kid or parent name..."
              aria-label="Search kid or parent name"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-auto w-full rounded-full border-0 bg-soft-lavender py-3 pr-4 pl-12 text-body-md text-deep-indigo placeholder:text-muted-slate focus-visible:ring-2 focus-visible:ring-light-primary md:text-body-md"
            />
          </label>

          <FilterPills
            options={filters}
            value={activeClass}
            onChange={setActiveClass}
            activeClassName="bg-pastel-purple text-deep-indigo"
          />
        </section>

        <section aria-label="Kids and parents list">
          <ul className="flex flex-col gap-3">
            {visible.map((kid) => (
              <li key={kid.id}>
                <article className="flex w-full flex-col gap-3 rounded-xl border border-light-outline bg-light-surface p-4 shadow-soft">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="size-12 shrink-0 ring-2 ring-soft-lavender">
                      <AvatarImage src={kid.avatar} alt={kid.name} />
                      <AvatarFallback className="bg-soft-lavender text-deep-indigo">
                        {initials(kid.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex min-w-0 flex-col gap-1">
                      <h2 className="text-title-md text-deep-indigo">{kid.name}</h2>
                      <Badge className="self-start rounded-full bg-pastel-mint px-2 py-1 text-label-sm text-deep-indigo tabular-nums">
                        {kid.age ? `${kid.age} yrs • ` : ""}
                        {kid.className}
                      </Badge>
                    </div>
                  </div>

                  <hr className="border-t border-light-outline" />

                  <div className="flex items-center justify-between gap-3">
                    <p className="min-w-0 text-body-sm text-muted-slate">
                      Parent:{" "}
                      <span className="font-semibold text-deep-indigo">
                        {kid.parentName}
                      </span>
                    </p>
                    <div className="flex shrink-0 items-center gap-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Message ${kid.parentName} on WhatsApp`}
                        className="size-9 rounded-full bg-pastel-mint text-deep-indigo hover:bg-pastel-mint/90"
                      >
                        <MessageCircle className="size-[18px]" aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Call ${kid.parentName}`}
                        className="size-9 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
                      >
                        <Phone className="size-[18px]" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <BottomNav variant="teacher" active="kids" />
    </Screen>
  );
}
