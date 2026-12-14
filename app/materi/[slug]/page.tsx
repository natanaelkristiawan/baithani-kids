import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  Share2,
  Star,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LessonArt } from "@/components/site/lesson-art";
import { Screen } from "@/components/site/screen";
import { getLesson, getLessons } from "@/lib/db";
import { getAuthContext } from "@/lib/auth";

export default async function MateriDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ from?: string }>;
}) {
  const [{ slug }, { from }] = await Promise.all([params, searchParams]);
  const context = await getAuthContext();
  if (!context && from !== "guest") redirect("/");
  const fromQuery = from === "guest" ? "?from=guest" : "";
  const lesson = await getLesson(slug);
  if (!lesson) notFound();

  const related = (await getLessons()).filter((item) => item.slug !== lesson.slug);

  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-5 px-5 pt-6 pb-6">
        <header className="flex items-center justify-between gap-3">
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="size-11 shrink-0 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
          >
            <Link href={`/materi${fromQuery}`} aria-label="Back to Materi">
              <ArrowLeft className="size-[22px]" aria-hidden="true" />
            </Link>
          </Button>

          <h1 className="text-center text-title-lg text-deep-indigo">Materi Detail</h1>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Share lesson"
            className="size-11 shrink-0 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
          >
            <Share2 className="size-5" aria-hidden="true" />
          </Button>
        </header>

        <section aria-label="Lesson Overview" className="flex flex-col gap-3">
          <LessonArt
            pastel={lesson.pastel}
            theme={lesson.theme}
            className="h-52 w-full rounded-xl shadow-soft"
            iconClassName="size-20"
          />

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-full bg-pastel-mint px-3 py-1 text-label-sm text-deep-indigo">
                {lesson.tag}
              </Badge>
              <Badge className="rounded-full bg-soft-lavender px-3 py-1 text-label-sm text-deep-indigo tabular-nums">
                {lesson.date}
              </Badge>
            </div>

            <h2 className="text-headline-lg text-deep-indigo">{lesson.title}</h2>

            <p className="flex items-center gap-1 text-body-md text-muted-slate tabular-nums">
              <BookOpen className="size-[18px] text-light-primary" aria-hidden="true" />
              <span>{lesson.reference}</span>
            </p>
          </div>
        </section>

        <section aria-label="Memory Verse">
          <article className="flex w-full flex-col gap-2 rounded-xl bg-pastel-yellow p-5 shadow-soft">
            <div className="flex items-center gap-1">
              <Star className="size-[18px] fill-deep-indigo text-deep-indigo" aria-hidden="true" />
              <span className="text-label-sm tracking-wider text-deep-indigo uppercase">
                MEMORY VERSE
              </span>
            </div>
            <blockquote className="text-pretty text-title-md text-deep-indigo">
              {lesson.memoryVerse}
            </blockquote>
          </article>
        </section>

        <section aria-label="Lesson Summary and Activity" className="flex flex-col gap-3">
          <h2 className="text-title-lg text-deep-indigo">Lesson Summary</h2>

          <div className="flex max-w-prose flex-col gap-2">
            {lesson.summary.map((paragraph) => (
              <p key={paragraph} className="text-pretty text-body-md text-muted-slate">
                {paragraph}
              </p>
            ))}
          </div>

          {lesson.attachment ? (
            <article className="flex w-full items-center justify-between gap-3 rounded-xl bg-soft-lavender p-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-light-surface text-light-primary shadow-soft">
                  <FileText className="size-6" aria-hidden="true" />
                </div>
                <div className="flex min-w-0 flex-col">
                  <h3 className="text-title-md text-deep-indigo">
                    {lesson.attachment.name}
                  </h3>
                  <p className="text-body-sm text-muted-slate tabular-nums">
                    {lesson.attachment.size}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Download ${lesson.attachment.name}`}
                className="size-10 shrink-0 rounded-full bg-light-primary text-light-on-primary shadow-soft hover:bg-light-primary/90"
              >
                <Download className="size-5" aria-hidden="true" />
              </Button>
            </article>
          ) : null}
        </section>

        <section aria-label="Related Materi" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-title-lg text-deep-indigo">Related Materi</h2>
            <Link href={`/materi${fromQuery}`} className="text-label-lg text-light-primary">
              See all
            </Link>
          </div>

          <div className="no-scrollbar flex items-stretch gap-3 overflow-x-auto py-1">
            {related.slice(0, 3).map((item) => (
              <Link
                key={item.slug}
                href={`/materi/${item.slug}${fromQuery}`}
                className={`flex w-44 shrink-0 flex-col justify-between gap-3 rounded-xl p-3 shadow-soft transition-transform active:scale-95 ${item.pastel}`}
              >
                <LessonArt
                  pastel={item.pastel}
                  theme={item.theme}
                  className="h-24 w-full rounded-md"
                  iconClassName="size-8"
                />
                <div className="flex items-end justify-between gap-1">
                  <div className="min-w-0">
                    <h3 className="text-balance text-title-md text-deep-indigo">
                      {item.title}
                    </h3>
                    <p className="text-body-sm text-deep-indigo">
                      {item.verse} • {item.theme}
                    </p>
                  </div>
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-light-surface text-deep-indigo shadow-soft">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Screen>
  );
}
