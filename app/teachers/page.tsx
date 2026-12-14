import Link from "next/link";
import { ArrowLeft, MessageCircle, Phone, Plus } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Screen } from "@/components/site/screen";
import { getTeachers } from "@/lib/db";
import { requireTeacher } from "@/lib/auth";

export default async function TeachersPage() {
  await requireTeacher();
  const teachers = await getTeachers();
  const onDuty = teachers.filter((teacher) => teacher.onDuty);

  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-5 px-5 pt-6 pb-6">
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
            <h1 className="text-headline-lg text-deep-indigo">Teachers</h1>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Add new teacher"
            className="size-11 shrink-0 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
          >
            <Plus className="size-6" aria-hidden="true" />
          </Button>
        </header>

        <section aria-label="Teaching This Sunday">
          <article className="flex w-full flex-col gap-3 rounded-xl bg-pastel-mint p-5 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-title-lg text-deep-indigo">Teaching This Sunday</h2>
              <Badge className="rounded-full bg-light-surface/80 px-2 py-1 text-label-sm text-deep-indigo tabular-nums">
                14 Dec
              </Badge>
            </div>

            <ul className="flex flex-col gap-2">
              {onDuty.map((teacher) => (
                <li
                  key={teacher.id}
                  className="flex items-center gap-3 rounded-lg bg-light-surface/75 px-3 py-2"
                >
                  <Avatar className="size-10 shrink-0 ring-2 ring-light-surface">
                    <AvatarImage src={teacher.avatar} alt={teacher.name} />
                  </Avatar>
                  <p className="text-body-md text-deep-indigo">
                    <span className="font-bold">{teacher.name}</span> –{" "}
                    {teacher.className}
                  </p>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section aria-label="All Teachers" className="flex flex-col gap-3">
          <h2 className="text-title-lg text-deep-indigo">All Teachers</h2>

          <ul className="flex flex-col gap-3">
            {teachers.map((teacher) => (
              <li key={teacher.id}>
                <article className="flex w-full items-center justify-between gap-3 rounded-xl border border-light-outline bg-light-surface p-3 shadow-soft">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="size-12 shrink-0 ring-2 ring-soft-lavender">
                      <AvatarImage src={teacher.avatar} alt={teacher.name} />
                    </Avatar>
                    <div className="flex min-w-0 flex-col gap-1">
                      <h3 className="text-title-md text-deep-indigo">{teacher.name}</h3>
                      <Badge
                        className={`self-start rounded-full px-2 py-1 text-label-sm text-deep-indigo ${teacher.pastel}`}
                      >
                        {teacher.className}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Message ${teacher.name} on WhatsApp`}
                      className="size-9 rounded-full bg-pastel-mint text-deep-indigo hover:bg-pastel-mint/90"
                    >
                      <MessageCircle className="size-[18px]" aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Call ${teacher.name}`}
                      className="size-9 rounded-full bg-soft-lavender text-deep-indigo hover:bg-soft-lavender/80"
                    >
                      <Phone className="size-[18px]" aria-hidden="true" />
                    </Button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </Screen>
  );
}
