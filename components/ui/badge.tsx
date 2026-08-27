import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "gold" | "success" | "error" | "warning";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "bg-bg-elevated text-text-secondary border border-border",
    gold: "bg-gold/10 text-gold border border-gold/20",
    success: "bg-green-950/30 text-green-400 border border-green-900/30",
    error: "bg-red-950/30 text-red-400 border border-red-900/30",
    warning: "bg-amber-950/30 text-amber-400 border border-amber-900/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function GeminiStatusBadge({ connected }: { connected: boolean }) {
  return (
    <Badge variant={connected ? "success" : "default"}>
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          connected ? "bg-green-400 animate-pulse" : "bg-text-muted"
        )}
      />
      {connected ? "Gemini Connected" : "No API Key"}
    </Badge>
  );
}
