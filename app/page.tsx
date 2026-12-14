import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Church,
  Hand,
  PartyPopper,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BottomNav } from "@/components/site/bottom-nav";
import { LessonArt } from "@/components/site/lesson-art";
import { Screen } from "@/components/site/screen";
import { getEvents, getLessons } from "@/lib/db";

export default async function PublicHomePage() {
  const [allEvents, allLessons] = await Promise.all([getEvents(), getLessons()]);
  const featuredEvent = allEvents.find((event) => event.isFeatured) ?? allEvents[0];
  const david = allLessons.find((lesson) => lesson.slug === "david-and-goliath")!;
  const noah = allLessons.find((lesson) => lesson.slug === "noahs-ark")!;

  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-5 px-5 pt-6 pb-28">
        <header className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-pastel-purple text-deep-indigo shadow-soft">
              <Church className="size-6" aria-hidden="true" />
            </div>
            <div className="flex min-w-0 flex-col">
              <h1 className="text-title-lg text-deep-indigo">Sunday School</h1>
              <p className="flex items-center gap-1 text-body-sm text-muted-slate">
                <span>Welcome, Parents!</span>
                <Hand className="size-4 text-light-primary" aria-hidden="true" />
              </p>
            </div>
          </div>

          <Link
            href="/sign-in"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-soft-lavender px-4 py-2 text-label-lg text-deep-indigo transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Sign In
          </Link>
        </header>

        <section aria-label="Sunday School Welcome Banner">
          <article className="grid w-full grid-cols-12 items-center gap-3 rounded-xl bg-linear-to-br from-pastel-purple to-soft-lavender p-5 shadow-soft">
            <div className="col-span-7 flex flex-col items-start gap-2">
              <h2 className="text-headline-md text-balance text-deep-indigo">
                Growing in Faith Together
              </h2>
              <p className="text-body-sm text-pretty text-deep-indigo">
                Every Sunday • 09:00 AM at Kids Hall
              </p>
              <Badge className="rounded-full bg-light-surface px-3 py-1 text-label-sm text-deep-indigo shadow-soft">
                Open for Ages 3–12
              </Badge>
            </div>

            <div className="col-span-5 flex justify-end">
              <div className="flex size-28 items-center justify-center rounded-lg bg-light-surface/60 shadow-soft">
                <BookOpen className="size-12 text-deep-indigo/70" aria-hidden="true" />
              </div>
            </div>
          </article>
        </section>

        <section aria-label="Next Event" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-title-lg text-deep-indigo">Next Event</h2>
            <Link href="/events" className="text-label-lg text-light-primary">
              See all
            </Link>
          </div>

          <Link
            href={`/events/${featuredEvent.id}`}
            className="flex w-full items-center justify-between gap-3 rounded-xl bg-pastel-yellow p-4 shadow-soft transition-transform active:scale-[0.98]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-md bg-light-surface shadow-soft">
                <span className="text-label-sm text-deep-indigo">
                  {featuredEvent.month}
                </span>
                <span className="text-title-lg text-deep-indigo tabular-nums">
                  {featuredEvent.day}
                </span>
              </div>

              <div className="flex min-w-0 flex-col gap-1">
                <h3 className="flex items-center gap-1 text-title-md text-deep-indigo">
                  <span>{featuredEvent.title}</span>
                  <PartyPopper className="size-[18px] shrink-0" aria-hidden="true" />
                </h3>
                <p className="text-balance text-body-sm text-deep-indigo tabular-nums">
                  {featuredEvent.when}
                </p>
              </div>
            </div>

            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-light-surface text-deep-indigo shadow-soft">
              <ArrowRight className="size-[18px]" aria-hidden="true" />
            </span>
          </Link>
        </section>

        <section aria-label="Latest Materi" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-title-lg text-deep-indigo">Latest Materi</h2>
            <Link
              href="/materi?from=guest"
              className="text-label-lg text-light-primary"
            >
              See all
            </Link>
          </div>

          <ul className="flex flex-col gap-3">
            {[
              {
                lesson: david,
                reference: "1 Samuel 17 • Dec 14",
                tagClassName: "bg-pastel-mint",
              },
              {
                lesson: noah,
                reference: "Genesis 6–9 • Dec 7",
                tagClassName: "bg-pastel-coral",
              },
            ].map(({ lesson, reference, tagClassName }) => (
              <li key={lesson.slug}>
                <Link
                  href={`/materi/${lesson.slug}?from=guest`}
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
                      <h3 className="text-title-md text-deep-indigo">
                        {lesson.title}
                      </h3>
                      <p className="text-body-sm text-muted-slate tabular-nums">
                        {reference}
                      </p>
                      <Badge
                        className={`rounded-full px-2 py-1 text-label-sm text-deep-indigo ${tagClassName}`}
                      >
                        All Classes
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

      <BottomNav variant="guest" active="home" />
    </Screen>
  );
}
