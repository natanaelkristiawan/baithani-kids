import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpenText, FileText, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/site/bottom-nav";
import { Screen } from "@/components/site/screen";
import { getLessons } from "@/lib/db";
import { getAuthContext } from "@/lib/auth";

export default async function MateriPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  const fromQuery = from === "guest" ? "?from=guest" : "";
  const [context, allLessons] = await Promise.all([getAuthContext(), getLessons()]);
  if (!context && from !== "guest") redirect("/");
  const role = context?.role;
  const navVariant = role === "teacher" ? "teacher" : role === "parent" ? "parent" : "guest";
  const featuredLesson =
    allLessons.find((lesson) => lesson.isFeatured) ?? allLessons[0];
  const lessons = allLessons.filter((lesson) => lesson.slug !== featuredLesson.slug);

  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-5 px-5 pt-6 pb-28">
        <header className="flex items-center justify-between gap-3">
          <h1 className="text-headline-lg text-deep-indigo">Materi &amp; Lessons</h1>

          {role === "teacher" ? (
            <Button
              asChild
              size="icon"
              className="size-11 shrink-0 rounded-full bg-light-primary text-light-on-primary shadow-soft hover:bg-light-primary/90"
            >
              <Link href="/materi/new" aria-label="Add new lesson material">
                <Plus className="size-6" aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
        </header>

        <section aria-label="Featured Sunday Lesson">
          <article className="flex w-full flex-col gap-4 rounded-xl bg-pastel-yellow p-5 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <Badge className="rounded-full bg-light-surface/80 px-3 py-1 text-label-sm text-deep-indigo">
                THIS SUNDAY
              </Badge>
              <BookOpenText className="size-6 text-deep-indigo" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-1">
              <h2 className="text-headline-lg text-deep-indigo">
                {featuredLesson.title}
              </h2>
              <p className="text-body-md text-deep-indigo tabular-nums">
                {featuredLesson.reference}
              </p>
            </div>

            <div>
              <Button
                asChild
                className="rounded-full bg-light-surface px-5 py-2 text-label-lg text-deep-indigo shadow-soft hover:bg-light-surface/90"
              >
                <Link href={`/materi/${featuredLesson.slug}${fromQuery}`}>Open Materi →</Link>
              </Button>
            </div>
          </article>
        </section>

        <section aria-label="All Lessons" className="flex flex-col gap-3">
          <h2 className="text-title-lg text-deep-indigo">All Lessons</h2>

          <ul className="flex flex-col gap-3">
            {lessons.map((lesson) => (
              <li key={lesson.slug}>
                <Link
                  href={`/materi/${lesson.slug}${fromQuery}`}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-light-outline bg-light-surface p-3 shadow-soft transition-transform active:scale-[0.98]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex size-14 shrink-0 flex-col items-center justify-center rounded-md ${lesson.pastel}`}
                    >
                      <span className="text-label-sm text-deep-indigo">
                        {lesson.month}
                      </span>
                      <span className="text-title-md text-deep-indigo tabular-nums">
                        {lesson.day}
                      </span>
                    </div>
                    <div className="flex min-w-0 flex-col gap-1">
                      <h3 className="text-title-md text-deep-indigo">{lesson.title}</h3>
                      <Badge className="self-start rounded-full bg-soft-lavender px-2 py-1 text-label-sm text-light-primary">
                        {lesson.tag}
                      </Badge>
                    </div>
                  </div>
                  <span
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-soft-lavender text-deep-indigo"
                    aria-label="Includes PDF guide"
                  >
                    <FileText className="size-[18px]" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <BottomNav variant={navVariant} active="materi" />
    </Screen>
  );
}
