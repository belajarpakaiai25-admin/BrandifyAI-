"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, RefreshCw, Download, ArrowRight, Sparkles, ImageIcon,
} from "lucide-react";
import { cn, toDataURL, downloadBase64Image } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LoadingState } from "@/components/ui/loading-state";
import { ErrorState } from "@/components/ui/error-state";
import type { LogoConcept } from "@/types";
import type { GeminiError } from "@/lib/ai/gemini";

interface LogoResultsProps {
  concepts: LogoConcept[];
  loading: boolean;
  error: GeminiError | Error | null;
  regeneratingIndex: number | null;
  brandName: string;
  onSelect: (concept: LogoConcept) => void;
  onRegenerate: (index: number) => void;
  onRetry: () => void;
  onBrandify: () => void;
  onChangeKey: () => void;
  selectedId: string | null;
}

const GENERATION_MESSAGES = [
  "Memahami brandmu...",
  "Membuat arah visual...",
  "Menghasilkan konsep logo...",
  "Menerapkan preferensi gayamu...",
  "Hampir selesai...",
];

const REGEN_MESSAGES = [
  "Membuat arah baru...",
  "Mengeksplorasi konsep segar...",
  "Menghasilkan variasi...",
];

export function LogoResults({
  concepts,
  loading,
  error,
  regeneratingIndex,
  brandName,
  onSelect,
  onRegenerate,
  onRetry,
  onBrandify,
  onChangeKey,
  selectedId,
}: LogoResultsProps) {

  // Loading state — initial generation
  if (loading && concepts.length === 0) {
    return (
      <div className="min-h-[360px] flex items-center justify-center">
        <div className="text-center space-y-6">
          <LoadingState messages={GENERATION_MESSAGES} />
          <p className="text-sm text-text-secondary">
            Membuat 4 konsep logo untuk{" "}
            <span className="text-text-primary font-medium">{brandName || "brandmu"}</span>
          </p>
        </div>
      </div>
    );
  }

  // Error state — nothing generated
  if (error && concepts.length === 0) {
    return (
      <ErrorState
        error={error}
        onRetry={onRetry}
        onChangeKey={onChangeKey}
        className="min-h-[280px] flex items-center justify-center"
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-text-primary">
            Konsep Logo
          </h3>
          <p className="text-sm text-text-secondary mt-0.5">
            {brandName && <span className="text-text-primary font-medium">{brandName}</span>}
            {brandName && " · "}
            Pilih konsep untuk melanjutkan
          </p>
        </div>
        {selectedId && (
          <Button
            size="md"
            onClick={onBrandify}
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="right"
          >
            Brandify Logo Ini
          </Button>
        )}
      </div>

      {/* Error banner (partial — some concepts generated) */}
      {error && concepts.length > 0 && (
        <ErrorState error={error} onRetry={onRetry} onChangeKey={onChangeKey} compact />
      )}

      {/* Concepts grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {concepts.map((concept, i) => (
            <motion.div
              key={concept.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              className={cn(
                "group relative rounded-2xl border overflow-hidden transition-all duration-200",
                concept.id === selectedId
                  ? "border-gold/60 shadow-[0_0_0_1px_#C9A96E30,0_4px_24px_#C9A96E10]"
                  : "border-border hover:border-border-light"
              )}
            >
              {/* Image area */}
              <div className="relative aspect-square bg-bg-card flex items-center justify-center">
                {regeneratingIndex === i ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-bg-card">
                    <LoadingState messages={REGEN_MESSAGES} />
                  </div>
                ) : concept.imageData ? (
                  <img
                    src={toDataURL(concept.imageData, concept.mimeType)}
                    alt={`Konsep logo ${i + 1} untuk ${brandName}`}
                    className="w-full h-full object-contain p-4"
                  />
                ) : (
                  <ImageIcon className="w-10 h-10 text-text-muted" />
                )}

                {/* Selected overlay */}
                {concept.id === selectedId && (
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-gold flex items-center justify-center shadow-lg">
                    <Check className="w-3.5 h-3.5 text-bg-primary" strokeWidth={3} />
                  </div>
                )}

                {/* Concept number */}
                <div className="absolute top-3 left-3 w-6 h-6 rounded-full bg-bg-primary/70 border border-border flex items-center justify-center">
                  <span className="text-[10px] text-text-secondary font-medium">{i + 1}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="p-3 bg-bg-elevated border-t border-border flex items-center gap-2">
                <Button
                  size="sm"
                  variant={concept.id === selectedId ? "primary" : "secondary"}
                  onClick={() => onSelect(concept)}
                  className="flex-1"
                  icon={concept.id === selectedId ? <Check className="w-3.5 h-3.5" /> : undefined}
                >
                  {concept.id === selectedId ? "Dipilih" : "Pilih Logo"}
                </Button>
                <button
                  onClick={() => onRegenerate(i)}
                  disabled={regeneratingIndex !== null}
                  title="Buat ulang konsep ini"
                  className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-border-light transition-colors disabled:opacity-40"
                  aria-label={`Buat ulang konsep ${i + 1}`}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() =>
                    downloadBase64Image(
                      concept.imageData,
                      concept.mimeType,
                      `${brandName || "logo"}-konsep-${i + 1}.png`
                    )
                  }
                  title="Unduh konsep ini"
                  className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-border-light transition-colors"
                  aria-label={`Unduh konsep ${i + 1}`}
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Loading placeholder cards while generating remaining */}
        {loading &&
          concepts.length > 0 &&
          Array.from({ length: Math.max(0, 4 - concepts.length) }).map((_, i) => (
            <div
              key={`placeholder-${i}`}
              className="rounded-2xl border border-border bg-bg-card aspect-square flex items-center justify-center animate-pulse"
            >
              <div className="text-center space-y-3">
                <Sparkles className="w-6 h-6 text-gold/30 mx-auto animate-spin-slow" />
                <p className="text-xs text-text-muted">Membuat...</p>
              </div>
            </div>
          ))}
      </div>

      {/* Bottom CTA */}
      {selectedId && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-2"
        >
          <Button
            size="lg"
            onClick={onBrandify}
            className="w-full"
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="right"
          >
            Brandify Logo Ini →
          </Button>
          <p className="text-xs text-text-muted text-center mt-2">
            Visualisasikan logo pilihanmu di produk nyata
          </p>
        </motion.div>
      )}
    </div>
  );
}
