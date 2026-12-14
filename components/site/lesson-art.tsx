import {
  BookOpen,
  HeartHandshake,
  Ship,
  Shield,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconByTheme: Record<string, LucideIcon> = {
  Obedience: Ship,
  Courage: Shield,
  Kindness: HeartHandshake,
  Joy: Sparkles,
};

export function LessonArt({
  pastel,
  theme,
  className,
  iconClassName,
}: {
  pastel: string;
  theme?: string;
  className?: string;
  iconClassName?: string;
}) {
  const Icon = (theme && iconByTheme[theme]) || BookOpen;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden bg-linear-to-br from-white/50 to-transparent",
        pastel,
        className,
      )}
    >
      <Icon
        className={cn("text-deep-indigo/70", iconClassName ?? "size-8")}
        strokeWidth={1.5}
      />
    </div>
  );
}
