import Link from "next/link";
import { ChevronRight, PartyPopper } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/site/bottom-nav";
import { Screen } from "@/components/site/screen";
import { getEvents } from "@/lib/db";

export default async function EventsPage() {
  const allEvents = await getEvents();
  const featuredEvent = allEvents.find((event) => event.isFeatured) ?? allEvents[0];
  const events = allEvents.filter((event) => event.id !== featuredEvent.id);
  const currentMonth = new Date().toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-5 px-5 pt-6 pb-28">
        <header className="flex items-center justify-between gap-3">
          <h1 className="text-headline-lg text-deep-indigo">Events</h1>
          <Badge className="shrink-0 rounded-full bg-soft-lavender px-3 py-1 text-label-sm text-deep-indigo tabular-nums">
            {currentMonth}
          </Badge>
        </header>

        <section aria-label="Featured Upcoming Event">
          <article className="flex w-full flex-col gap-4 rounded-xl bg-pastel-yellow p-5 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <Badge className="rounded-full bg-light-surface/80 px-3 py-1 text-label-sm text-deep-indigo">
                NEXT EVENT
              </Badge>
              <PartyPopper className="size-6 text-deep-indigo" aria-hidden="true" />
            </div>

            <div className="flex items-center gap-3">
              <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-md bg-light-surface shadow-soft">
                <span className="text-label-sm text-deep-indigo">
                  {featuredEvent.month}
                </span>
                <span className="text-title-lg text-deep-indigo tabular-nums">
                  {featuredEvent.day}
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <h2 className="text-title-lg text-deep-indigo">
                  {featuredEvent.title}
                </h2>
                <p className="text-balance text-body-sm text-deep-indigo tabular-nums">
                  {featuredEvent.when}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <Badge className="rounded-full bg-light-surface/80 px-3 py-1 text-label-sm text-deep-indigo tabular-nums">
                {featuredEvent.tag}
              </Badge>
              <Button
                asChild
                className="rounded-full bg-light-surface px-4 py-2 text-label-lg text-deep-indigo shadow-soft hover:bg-light-surface/90"
              >
                <Link href={`/events/${featuredEvent.id}`}>View Details →</Link>
              </Button>
            </div>
          </article>
        </section>

        <section aria-label="Upcoming Events" className="flex flex-col gap-3">
          <h2 className="text-title-lg text-deep-indigo">Upcoming Events</h2>

          <ul className="flex flex-col gap-3">
            {events.map((event) => (
              <li key={event.id}>
                <Link
                  href={`/events/${event.id}`}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-light-outline bg-light-surface p-3 shadow-soft transition-transform active:scale-[0.98]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex size-14 shrink-0 flex-col items-center justify-center rounded-md ${event.pastel}`}
                    >
                      <span className="text-label-sm text-deep-indigo">
                        {event.month}
                      </span>
                      <span className="text-title-md text-deep-indigo tabular-nums">
                        {event.day}
                      </span>
                    </div>
                    <div className="flex min-w-0 flex-col gap-1">
                      <h3 className="text-title-md text-deep-indigo">
                        {event.title}
                      </h3>
                      <p className="text-body-sm text-muted-slate tabular-nums">
                        {event.when}
                      </p>
                      <Badge
                        className={`rounded-full px-2 py-1 text-label-sm text-deep-indigo ${
                          event.id === "new-year" ? "bg-soft-lavender" : event.pastel
                        }`}
                      >
                        {event.tag}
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

      <BottomNav variant="guest" active="events" />
    </Screen>
  );
}
