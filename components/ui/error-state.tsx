"use client";

import React from "react";
import { AlertCircle, RefreshCw, Wifi, Key, Clock } from "lucide-react";
import { Button } from "./button";
import { cn } from "@/lib/utils";
import type { GeminiError } from "@/lib/ai/gemini";

interface ErrorStateProps {
  error: GeminiError | Error | string;
  onRetry?: () => void;
  onChangeKey?: () => void;
  className?: string;
  compact?: boolean;
}

function getErrorConfig(error: GeminiError | Error | string) {
  const isGeminiError = typeof error === "object" && "code" in error;
  const code = isGeminiError ? (error as GeminiError).code : "unknown";
  const message =
    typeof error === "string"
      ? error
      : error.message;

  const configs: Record<string, { icon: React.ReactNode; showChangeKey: boolean; retryable: boolean }> = {
    "invalid-key": {
      icon: <Key className="w-5 h-5 text-amber-400" />,
      showChangeKey: true,
      retryable: false,
    },
    "quota-exhausted": {
      icon: <AlertCircle className="w-5 h-5 text-orange-400" />,
      showChangeKey: false,
      retryable: false,
    },
    "rate-limit": {
      icon: <Clock className="w-5 h-5 text-yellow-400" />,
      showChangeKey: false,
      retryable: true,
    },
    "network-error": {
      icon: <Wifi className="w-5 h-5 text-red-400" />,
      showChangeKey: false,
      retryable: true,
    },
    "generation-failed": {
      icon: <AlertCircle className="w-5 h-5 text-red-400" />,
      showChangeKey: false,
      retryable: true,
    },
  };
  return {
    ...(configs[code] || {
      icon: <AlertCircle className="w-5 h-5 text-red-400" />,
      showChangeKey: false,
      retryable: isGeminiError ? (error as GeminiError).retryable : true,
    }),
    message,
  };
}

export function ErrorState({ error, onRetry, onChangeKey, className, compact }: ErrorStateProps) {
  const config = getErrorConfig(error);

  if (compact) {
    return (
      <div className={cn("flex items-start gap-3 p-4 rounded-xl bg-red-950/20 border border-red-900/30", className)}>
        <div className="mt-0.5 shrink-0">{config.icon}</div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-text-primary">{config.message}</p>
          <div className="flex gap-2 mt-2">
            {config.retryable && onRetry && (
              <button
                onClick={onRetry}
                className="text-xs text-gold hover:text-gold-light flex items-center gap-1 transition-colors"
              >
                <RefreshCw className="w-3 h-3" /> Coba lagi
              </button>
            )}
            {config.showChangeKey && onChangeKey && (
              <button
                onClick={onChangeKey}
                className="text-xs text-gold hover:text-gold-light flex items-center gap-1 transition-colors"
              >
                <Key className="w-3 h-3" /> Ganti API Key
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col items-center gap-4 p-8 text-center rounded-2xl border border-red-900/30 bg-red-950/10", className)}>
      <div className="w-12 h-12 rounded-full bg-red-950/30 flex items-center justify-center">
        {config.icon}
      </div>
      <p className="text-sm text-text-primary max-w-xs">{config.message}</p>
      <div className="flex gap-2">
        {config.retryable && onRetry && (
          <Button variant="secondary" size="sm" onClick={onRetry} icon={<RefreshCw className="w-3.5 h-3.5" />}>
            Coba lagi
          </Button>
        )}
        {config.showChangeKey && onChangeKey && (
          <Button variant="outline" size="sm" onClick={onChangeKey} icon={<Key className="w-3.5 h-3.5" />}>
            Ganti API Key
          </Button>
        )}
      </div>
    </div>
  );
}
