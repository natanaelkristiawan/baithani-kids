import Link from "next/link";
import { LogOut, Mail, UserRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/site/bottom-nav";
import { Screen } from "@/components/site/screen";
import { SignOutDialog } from "@/components/site/sign-out-dialog";
import { requireParent } from "@/lib/auth";
import { getParentDashboard } from "@/lib/db";

export default async function ParentProfilePage() {
  const context = await requireParent();
  const { kids } = await getParentDashboard(context.parentId!);
  const initials = context.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <Screen>
      <main className="flex flex-1 flex-col gap-5 px-5 pt-6 pb-28">
        <h1 className="text-headline-lg text-deep-indigo">Profile</h1>

        <section aria-label="Parent profile" className="flex flex-col items-center gap-3">
          <Avatar className="size-20 ring-2 ring-soft-lavender">
            <AvatarImage src={context.avatar} alt={context.name} />
            <AvatarFallback className="bg-soft-lavender text-headline-md text-deep-indigo">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col items-center gap-1">
            <h2 className="text-headline-md text-deep-indigo">{context.name}</h2>
            <p className="text-body-sm text-muted-slate">{context.email}</p>
          </div>
          <Badge className="rounded-full bg-soft-lavender px-3 py-1 text-label-sm text-light-primary">
            Parent
          </Badge>
        </section>

        <section aria-label="Account">
          <article className="flex flex-col gap-3 rounded-xl border border-light-outline bg-light-surface p-4 shadow-soft">
            <h2 className="text-title-md text-deep-indigo">Account</h2>
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-soft-lavender text-light-primary">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <div className="flex min-w-0 flex-col">
                <span className="text-label-sm text-muted-slate">Email</span>
                <span className="truncate text-body-md text-deep-indigo">
                  {context.email ?? "Not set"}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-soft-lavender text-light-primary">
                <UserRound className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="text-label-sm text-muted-slate">Role</span>
                <span className="text-body-md text-deep-indigo">Parent account</span>
              </div>
            </div>
          </article>
        </section>

        <section aria-label="My children" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-title-lg text-deep-indigo">My Children</h2>
            <Link href="/register-child" className="text-label-lg text-light-primary">
              Add
            </Link>
          </div>

          {kids.length === 0 ? (
            <p className="rounded-xl bg-soft-lavender px-4 py-3 text-body-sm text-muted-slate">
              No children registered yet.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {kids.map((kid) => (
                <li
                  key={kid.id}
                  className="flex items-center gap-3 rounded-xl border border-light-outline bg-light-surface p-3 shadow-soft"
                >
                  <Avatar className="size-10 shrink-0 ring-2 ring-soft-lavender">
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
                    <span className="text-title-md text-deep-indigo">{kid.name}</span>
                    <Badge className="self-start rounded-full bg-pastel-mint px-2 py-1 text-label-sm text-deep-indigo">
                      {kid.className}
                      {kid.age ? ` • ${kid.age} yrs` : ""}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <SignOutDialog
          trigger={
            <Button
              type="button"
              variant="outline"
              className="w-full rounded-full border-light-outline px-6 py-3 text-label-lg text-deep-indigo hover:bg-soft-lavender"
            >
              <LogOut className="size-[18px]" aria-hidden="true" />
              Sign out
            </Button>
          }
        />
      </main>

      <BottomNav variant="parent" active="profile" />
    </Screen>
  );
}
