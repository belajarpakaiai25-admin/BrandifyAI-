"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingStateProps {
  messages: string[];
  className?: string;
}

export function LoadingState({ messages, className }: LoadingStateProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (messages.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => Math.min(i + 1, messages.length - 1));
    }, 2200);
    return () => clearInterval(timer);
  }, [messages.length]);

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      {/* Gold spinner */}
      <div className="relative w-12 h-12">
        <svg className="w-12 h-12 animate-spin" viewBox="0 0 48 48" fill="none">
          <circle
            cx="24" cy="24" r="20"
            stroke="#272727"
            strokeWidth="3"
          />
          <path
            d="M24 4a20 20 0 0 1 20 20"
            stroke="#C9A96E"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-gold animate-pulse-gold" />
        </div>
      </div>

      {/* Message cycling */}
      <div className="h-6 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="text-sm text-text-secondary text-center"
          >
            {messages[index]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

interface LoadingCardProps {
  messages: string[];
  title?: string;
}

export function LoadingCard({ messages, title }: LoadingCardProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 p-12 rounded-2xl border border-border bg-bg-card min-h-[280px]">
      {title && <p className="text-sm font-medium text-text-secondary">{title}</p>}
      <LoadingState messages={messages} />
    </div>
  );
}

// Gold progress bar
interface ProgressBarProps {
  progress?: number; // 0-100, undefined = indeterminate
  className?: string;
}

export function ProgressBar({ progress, className }: ProgressBarProps) {
  return (
    <div className={cn("w-full h-0.5 bg-border rounded-full overflow-hidden", className)}>
      {progress !== undefined ? (
        <div
          className="h-full bg-gold rounded-full transition-all duration-500"
          style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
        />
      ) : (
        <div className="h-full w-1/3 bg-gold rounded-full animate-[shimmer_1.5s_ease-in-out_infinite]"
          style={{
            background: "linear-gradient(90deg, transparent 0%, #C9A96E 50%, transparent 100%)",
            backgroundSize: "200% 100%",
            animation: "shimmer 1.5s linear infinite",
          }}
        />
      )}
    </div>
  );
}
