import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  Hand,
  LogOut,
  Users,
  UsersRound,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/site/bottom-nav";
import { LessonArt } from "@/components/site/lesson-art";
import { Screen } from "@/components/site/screen";
import { SignOutDialog } from "@/components/site/sign-out-dialog";
import { getDashboard, getLessons } from "@/lib/db";
import { SERVICE_HEADER } from "@/lib/config";
import { requireTeacher } from "@/lib/auth";

const menu = [
  {
    href: "/attendance",
    label: "Attendance",
    subtitle: "Quick check-in",
    icon: ClipboardCheck,
    pastel: "bg-pastel-purple",
  },
  {
    href: "/kids",
    label: "Kids & Parents",
    subtitle: "Student directory",
    icon: Users,
    pastel: "bg-pastel-mint",
  },
  {
    href: "/materi",
    label: "Materi",
    subtitle: "Weekly lessons",
    icon: BookOpen,
    pastel: "bg-pastel-coral",
  },
  {
    href: "/teachers",
    label: "Teachers",
    subtitle: "Schedule & list",
    icon: UsersRound,
    pastel: "bg-pastel-yellow",
  },
];

export default async function DashboardPage() {
  const context = await requireTeacher();
  const [attendance, allLessons] = await Promise.all([getDashboard(), getLessons()]);
  const david = allLessons.find((lesson) => lesson.slug === "david-and-goliath")!;
  const percentage =
    attendance.total > 0
      ? Math.round((attendance.present / attendance.total) * 100)
      : 0;

  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-5 px-5 pt-6 pb-28">
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar className="size-12 shrink-0 ring-2 ring-soft-lavender">
              <AvatarImage src={context.avatar} alt={context.name} />
              <AvatarFallback className="bg-soft-lavender text-deep-indigo">
                {context.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex flex-col">
              <h1 className="flex items-center gap-1 text-headline-md text-deep-indigo">
                <span>Hi, {context.name}!</span>
                <Hand className="size-[22px] text-vibrant-purple" aria-hidden="true" />
              </h1>
              <p className="text-body-sm text-muted-slate">
                {SERVICE_HEADER}
              </p>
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
            <SignOutDialog
              trigger={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Sign out"
                  className="size-11 shrink-0 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
                >
                  <LogOut className="size-[20px]" aria-hidden="true" />
                </Button>
              }
            />
          </div>
        </header>

        <section aria-label="Today's Attendance Summary">
          <article className="flex w-full flex-col gap-3 rounded-xl bg-soft-lavender p-5 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <p className="text-body-md text-deep-indigo">
                Today&apos;s Attendance:{" "}
                <span className="font-bold tabular-nums">
                  {attendance.present} / {attendance.total} Kids Present
                </span>
              </p>
              <span className="shrink-0 text-label-lg text-light-primary tabular-nums">
                {percentage}%
              </span>
            </div>

            <div
              className="h-2.5 w-full overflow-hidden rounded-full bg-light-surface"
              role="progressbar"
              aria-valuenow={attendance.present}
              aria-valuemin={0}
              aria-valuemax={attendance.total}
              aria-label={`${attendance.present} of ${attendance.total} kids present`}
            >
              <div
                className="h-full rounded-full bg-vibrant-purple"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </article>
        </section>

        <section aria-label="Quick Menu">
          <div className="grid grid-cols-2 items-stretch gap-3">
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex h-full flex-col justify-between gap-5 rounded-xl p-4 shadow-soft transition-transform active:scale-95 ${item.pastel}`}
              >
                <div className="flex size-11 items-center justify-center rounded-md bg-light-surface/80 text-deep-indigo">
                  <item.icon className="size-6" aria-hidden="true" />
                </div>
                <div className="flex items-end justify-between gap-1">
                  <div className="min-w-0">
                    <h2 className="text-title-md text-deep-indigo">{item.label}</h2>
                    <p className="text-body-sm text-deep-indigo">{item.subtitle}</p>
                  </div>
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-light-surface text-deep-indigo shadow-soft">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section aria-label="This Week's Materi" className="flex flex-col gap-3">
          <h2 className="text-title-lg text-deep-indigo">This Week&apos;s Materi</h2>

          <Link
            href={`/materi/${david.slug}`}
            className="flex w-full items-center justify-between gap-3 rounded-xl border border-light-outline bg-light-surface p-3 shadow-soft transition-transform active:scale-[0.98]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <LessonArt
                pastel={david.pastel}
                theme={david.theme}
                className="size-16 rounded-md"
                iconClassName="size-7"
              />
              <div className="flex min-w-0 flex-col gap-1">
                <h3 className="text-title-md text-deep-indigo">{david.title}</h3>
                <Badge className="self-start rounded-full bg-soft-lavender px-2 py-1 text-label-sm text-light-primary">
                  {david.tag}
                </Badge>
              </div>
            </div>

            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-soft-lavender text-deep-indigo">
              <ChevronRight className="size-5" aria-hidden="true" />
            </span>
          </Link>
        </section>
      </main>

      <BottomNav variant="teacher" active="home" />
    </Screen>
  );
}
