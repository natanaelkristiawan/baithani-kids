"use client";

import { cn } from "@/lib/utils";

export function FilterPills({
  options,
  value,
  onChange,
  activeClassName,
}: {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  activeClassName: string;
}) {
  return (
    <div
      className="no-scrollbar flex items-center gap-2 overflow-x-auto py-1"
      role="tablist"
      aria-label="Filter by class"
    >
      {options.map((option) => {
        const isActive = option === value;
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-label-lg transition-colors",
              isActive
                ? activeClassName
                : "bg-soft-lavender text-deep-indigo",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
