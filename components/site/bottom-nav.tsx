import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Home,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "teacher" | "parent" | "guest";

type Item = {
  key: string;
  label: string;
  icon: LucideIcon;
  href?: string;
};

const navs: Record<Variant, Item[]> = {
  teacher: [
    { key: "home", label: "Home", icon: Home, href: "/dashboard" },
    { key: "attendance", label: "Attendance", icon: ClipboardCheck, href: "/attendance" },
    { key: "kids", label: "Kids", icon: Users, href: "/kids" },
    { key: "materi", label: "Materi", icon: BookOpen, href: "/materi" },
  ],
  parent: [
    { key: "home", label: "Home", icon: Home, href: "/parent" },
    { key: "attendance", label: "Attendance", icon: ClipboardCheck, href: "/parent/attendance" },
    { key: "materi", label: "Materi", icon: BookOpen, href: "/materi" },
    { key: "profile", label: "Profile", icon: User, href: "/parent/profile" },
  ],
  guest: [
    { key: "home", label: "Home", icon: Home, href: "/" },
    { key: "events", label: "Events", icon: CalendarDays, href: "/events" },
    { key: "materi", label: "Materi", icon: BookOpen, href: "/materi?from=guest" },
  ],
};

export function BottomNav({
  variant,
  active,
}: {
  variant: Variant;
  active: string;
}) {
  const items = navs[variant];
  return (
    <nav
      aria-label="Primary Navigation"
      className={cn(
        "fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md border-t border-light-outline bg-light-surface py-2 shadow-nav",
        variant === "guest" ? "px-5" : "px-4",
      )}
    >
      <ul
        className={cn(
          "grid items-center",
          variant === "guest" ? "grid-cols-3" : "grid-cols-4",
        )}
      >
        {items.map((item) => {
          const isActive = item.key === active;
          const content = (
            <>
              <item.icon
                className="size-6"
                strokeWidth={isActive ? 2.4 : 2}
                aria-hidden="true"
              />
              <span
                className={cn(
                  "text-label-sm",
                  isActive ? "text-light-primary" : "text-muted-slate",
                )}
              >
                {item.label}
              </span>
            </>
          );
          return (
            <li key={item.key}>
              {item.href ? (
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 py-1",
                    isActive ? "text-light-primary" : "text-muted-slate",
                  )}
                >
                  {content}
                </Link>
              ) : (
                <span className="flex flex-col items-center justify-center gap-1 py-1 text-muted-slate">
                  {content}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
