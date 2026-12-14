import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  PartyPopper,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/site/bottom-nav";
import { Screen } from "@/components/site/screen";
import { getEvent } from "@/lib/db";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) notFound();

  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-5 px-5 pt-6 pb-28">
        <header className="flex items-center justify-between gap-3">
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="size-11 shrink-0 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
          >
            <Link href="/events" aria-label="Back to Events">
              <ArrowLeft className="size-[22px]" aria-hidden="true" />
            </Link>
          </Button>

          <h1 className="text-center text-title-lg text-deep-indigo">Event Detail</h1>

          <div className="size-11 shrink-0" aria-hidden="true" />
        </header>

        <section aria-label="Event overview">
          <article
            className={`flex w-full flex-col gap-4 rounded-xl p-5 shadow-soft ${event.pastel}`}
          >
            <div className="flex items-center justify-between gap-3">
              <Badge className="rounded-full bg-light-surface/80 px-3 py-1 text-label-sm text-deep-indigo">
                {event.tag}
              </Badge>
              <PartyPopper className="size-6 text-deep-indigo" aria-hidden="true" />
            </div>

            <div className="flex items-center gap-3">
              <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-md bg-light-surface shadow-soft">
                <span className="text-label-sm text-deep-indigo">{event.month}</span>
                <span className="text-title-lg text-deep-indigo tabular-nums">
                  {event.day}
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <h2 className="text-title-lg text-deep-indigo">{event.title}</h2>
                <p className="text-balance text-body-sm text-deep-indigo tabular-nums">
                  {event.when}
                </p>
              </div>
            </div>
          </article>
        </section>

        <section aria-label="About this event">
          <article className="flex w-full flex-col gap-2 rounded-xl border border-light-outline bg-light-surface p-5 shadow-soft">
            <h2 className="text-title-md text-deep-indigo">About this event</h2>
            <p className="text-pretty text-body-md text-muted-slate">
              {event.description ??
                "Join us for this Sunday School event. More details will be shared by your teacher."}
            </p>
          </article>
        </section>

        <section aria-label="When and where">
          <ul className="flex flex-col gap-3 rounded-xl bg-soft-lavender p-5">
            <li className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-light-surface text-light-primary">
                <CalendarDays className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="text-label-sm text-muted-slate">Date</span>
                <span className="text-body-md text-deep-indigo">{event.when}</span>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-light-surface text-light-primary">
                <Clock className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="text-label-sm text-muted-slate">Time</span>
                <span className="text-body-md text-deep-indigo">
                  {event.timeLabel ?? "See event details"}
                </span>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-light-surface text-light-primary">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="text-label-sm text-muted-slate">Location</span>
                <span className="text-body-md text-deep-indigo">
                  {event.location ?? "Kids Hall"}
                </span>
              </div>
            </li>
          </ul>
        </section>
      </main>

      <BottomNav variant="guest" active="events" />
    </Screen>
  );
}
