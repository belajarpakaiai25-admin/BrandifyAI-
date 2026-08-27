"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export function Input({
  label,
  error,
  hint,
  icon,
  rightElement,
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-text-primary"
        >
          {label}
          {props.required && <span className="text-gold ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none">
            {icon}
          </div>
        )}
        <input
          id={inputId}
          className={cn(
            "w-full bg-bg-card border rounded-xl text-text-primary placeholder-text-muted",
            "transition-colors duration-150",
            "focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold/50",
            "disabled:opacity-40 disabled:cursor-not-allowed",
            "h-11 px-4 text-sm",
            icon && "pl-10",
            rightElement && "pr-12",
            error
              ? "border-red-500/50 focus:ring-red-500/20 focus:border-red-500/50"
              : "border-border hover:border-border-light",
            className
          )}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
      {hint && !error && <p className="text-xs text-text-secondary">{hint}</p>}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Textarea({ label, error, hint, className, id, ...props }: TextareaProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-text-primary">
          {label}
          {props.required && <span className="text-gold ml-1">*</span>}
        </label>
      )}
      <textarea
        id={inputId}
        className={cn(
          "w-full bg-bg-card border rounded-xl text-text-primary placeholder-text-muted",
          "transition-colors duration-150 resize-none",
          "focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold/50",
          "disabled:opacity-40 disabled:cursor-not-allowed",
          "px-4 py-3 text-sm min-h-[100px]",
          error
            ? "border-red-500/50 focus:ring-red-500/20"
            : "border-border hover:border-border-light",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
      {hint && !error && <p className="text-xs text-text-secondary">{hint}</p>}
    </div>
  );
}
