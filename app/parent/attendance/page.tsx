import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/site/bottom-nav";
import { Screen } from "@/components/site/screen";
import { requireParent } from "@/lib/auth";
import { getParentAttendance } from "@/lib/db";

export default async function ParentAttendancePage() {
  const context = await requireParent();
  const kids = await getParentAttendance(context.parentId!);

  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-5 px-5 pt-6 pb-28">
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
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
            <h1 className="text-headline-lg text-deep-indigo">Attendance</h1>
          </div>

          <Badge className="shrink-0 rounded-full bg-soft-lavender px-3 py-1 text-label-sm text-deep-indigo">
            <CalendarDays className="mr-1 size-3.5" aria-hidden="true" />
            Sundays
          </Badge>
        </header>

        {kids.length === 0 ? (
          <article className="flex flex-col items-center gap-3 rounded-xl border border-light-outline bg-light-surface p-6 text-center shadow-soft">
            <p className="text-title-md text-deep-indigo">No children yet</p>
            <p className="text-body-sm text-muted-slate">
              Register your child to start seeing their attendance here.
            </p>
            <Button
              asChild
              className="rounded-full bg-light-primary px-5 py-2 text-label-lg text-light-on-primary hover:bg-light-primary/90"
            >
              <Link href="/register-child">Register Child</Link>
            </Button>
          </article>
        ) : (
          kids.map(({ kid, rows }) => {
            const present = rows.filter((row) => row.status === "present").length;
            const total = rows.length;
            const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

            return (
              <section key={kid.id} aria-label={`${kid.name} attendance`}>
                <article className="flex w-full flex-col gap-4 rounded-xl border border-light-outline bg-light-surface p-4 shadow-soft">
                  <div className="flex items-center justify-between gap-3">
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
                      <div className="flex min-w-0 flex-col gap-1">
                        <h2 className="text-title-md text-deep-indigo">{kid.name}</h2>
                        <Badge className="self-start rounded-full bg-pastel-purple px-2 py-1 text-label-sm text-deep-indigo">
                          {kid.className}
                          {kid.age ? ` • ${kid.age} yrs` : ""}
                        </Badge>
                      </div>
                    </div>

                    <Badge className="shrink-0 rounded-full bg-pastel-mint px-3 py-1 text-title-md text-deep-indigo tabular-nums">
                      {percentage}%
                    </Badge>
                  </div>

                  <p className="text-body-sm text-muted-slate tabular-nums">
                    {present} of {total} Sundays present
                  </p>

                  {total === 0 ? (
                    <p className="rounded-lg bg-soft-lavender px-3 py-2 text-body-sm text-muted-slate">
                      No attendance recorded yet.
                    </p>
                  ) : (
                    <ul className="flex flex-col divide-y divide-light-outline">
                      {rows.map((row) => (
                        <li
                          key={row.label}
                          className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0"
                        >
                          <span className="text-body-md text-deep-indigo tabular-nums">
                            {row.label}
                          </span>
                          <Badge
                            className={`rounded-full px-2 py-1 text-label-sm text-deep-indigo ${
                              row.status === "present"
                                ? "bg-pastel-mint"
                                : "bg-pastel-coral"
                            }`}
                          >
                            {row.status === "present" ? "Present ✓" : "Absent"}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </section>
            );
          })
        )}
      </main>

      <BottomNav variant="parent" active="attendance" />
    </Screen>
  );
}
