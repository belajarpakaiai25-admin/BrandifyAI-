"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface SelectCardProps {
  selected?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

export function SelectCard({ selected, onClick, children, className, disabled }: SelectCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "relative flex flex-col items-center justify-center gap-1.5 px-3 py-3 rounded-xl border text-sm font-medium transition-all duration-150 select-none text-center",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
        "disabled:opacity-40 disabled:cursor-not-allowed",
        selected
          ? "border-gold/60 bg-gold/10 text-text-primary shadow-[0_0_0_1px_#C9A96E30]"
          : "border-border bg-bg-card text-text-secondary hover:border-border-light hover:text-text-primary hover:bg-bg-elevated",
        className
      )}
      aria-pressed={selected}
    >
      {selected && (
        <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-gold flex items-center justify-center">
          <Check className="w-2.5 h-2.5 text-bg-primary" strokeWidth={3} />
        </span>
      )}
      {children}
    </button>
  );
}

interface SelectCardGroupProps<T extends string> {
  label?: string;
  options: { value: T; label: string; icon?: React.ReactNode; description?: string }[];
  value: T;
  onChange: (value: T) => void;
  columns?: 2 | 3 | 4 | 5;
  className?: string;
}

export function SelectCardGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  columns = 3,
  className,
}: SelectCardGroupProps<T>) {
  const gridCols = {
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    5: "grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
  };

  return (
    <div className="flex flex-col gap-2">
      {label && <span className="text-sm font-medium text-text-primary">{label}</span>}
      <div className={cn("grid gap-2", gridCols[columns], className)}>
        {options.map((opt) => (
          <SelectCard
            key={opt.value}
            selected={value === opt.value}
            onClick={() => onChange(opt.value)}
          >
            {opt.icon && <span className="text-lg">{opt.icon}</span>}
            <span className="text-xs font-medium leading-tight">{opt.label}</span>
            {opt.description && (
              <span className="text-[10px] text-text-secondary leading-tight">{opt.description}</span>
            )}
          </SelectCard>
        ))}
      </div>
    </div>
  );
}
