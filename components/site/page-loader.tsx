import { Church } from "lucide-react";

export default function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-3 bg-background px-5"
    >
      <div className="relative flex size-16 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-pastel-purple/50 motion-safe:animate-ping motion-reduce:animate-none" />
        <span className="relative flex size-12 items-center justify-center rounded-full bg-soft-lavender text-light-primary shadow-soft">
          <Church
            className="size-6 motion-safe:animate-pulse motion-reduce:animate-none"
            aria-hidden="true"
          />
        </span>
      </div>
      <p className="text-label-lg text-muted-slate">Loading…</p>
      <span className="sr-only">Loading, please wait</span>
    </div>
  );
}
