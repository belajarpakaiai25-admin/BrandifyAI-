"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download, RefreshCw, ChevronRight, Package, ImageIcon,
} from "lucide-react";
import { cn, toDataURL, downloadBase64Image } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LoadingState } from "@/components/ui/loading-state";
import { ErrorState } from "@/components/ui/error-state";
import { getTemplateById } from "@/data/mockup-templates";
import type { MockupResult, ProductId } from "@/types";
import type { GeminiError } from "@/lib/ai/gemini";

const LOADING_MESSAGES = [
  "Menyiapkan produk...",
  "Menerapkan identitasmu...",
  "Merender mockup akhir...",
  "Menyempurnakan detail...",
];

const QUICK_PRODUCTS: { id: ProductId; label: string; emoji: string }[] = [
  { id: "paper-cup", label: "Gelas Kertas", emoji: "☕" },
  { id: "tshirt", label: "Kaos", emoji: "👕" },
  { id: "product-box", label: "Kotak", emoji: "📦" },
  { id: "business-card", label: "Kartu Nama", emoji: "💳" },
  { id: "store-sign", label: "Papan Toko", emoji: "🏪" },
];

interface MockupOutputProps {
  result: MockupResult | null;
  loading: boolean;
  error: GeminiError | Error | null;
  brandName: string;
  onRegenerate: () => void;
  onRetry: () => void;
  onChangeKey: () => void;
  onChangeProduct: (id: ProductId) => void;
  onGenerateBrandPack: () => void;
}

export function MockupOutput({
  result,
  loading,
  error,
  brandName,
  onRegenerate,
  onRetry,
  onChangeKey,
  onChangeProduct,
  onGenerateBrandPack,
}: MockupOutputProps) {
  const template = result ? getTemplateById(result.productId) : null;

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Main output area */}
      <div
        className={cn(
          "relative rounded-2xl border bg-bg-card overflow-hidden flex items-center justify-center",
          "min-h-[320px] lg:min-h-[420px]",
          result ? "border-border" : "border-border border-dashed"
        )}
      >
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-bg-card"
            >
              {/* Subtle animated background grid */}
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage:
                    "linear-gradient(#C9A96E 1px, transparent 1px), linear-gradient(90deg, #C9A96E 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <LoadingState messages={LOADING_MESSAGES} />
              <p className="text-xs text-text-secondary">
                Proses ini mungkin memakan waktu 15–30 detik
              </p>
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center p-6"
            >
              <ErrorState error={error} onRetry={onRetry} onChangeKey={onChangeKey} />
            </motion.div>
          ) : result ? (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full"
            >
              <img
                src={toDataURL(result.imageData, result.mimeType)}
                alt={`${brandName || "Brand"} mockup on ${template?.name || "product"}`}
                className="w-full h-full object-contain"
              />
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-4 text-center p-8"
            >
              <div className="w-16 h-16 rounded-2xl border border-border bg-bg-elevated flex items-center justify-center">
                <ImageIcon className="w-7 h-7 text-text-muted" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-secondary mb-1">
                  Mockupmu akan muncul di sini
                </p>
                <p className="text-xs text-text-muted">
                  Pilih produk dan klik Buat Mockup
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result label badge */}
        {result && template && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg-primary/80 border border-border backdrop-blur-sm">
            <span className="text-sm">{template.emoji}</span>
            <span className="text-xs text-text-secondary font-medium">{template.name}</span>
          </div>
        )}
      </div>

      {/* Action bar */}
      {result && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center gap-2"
        >
          <Button
            size="sm"
            variant="primary"
            icon={<Download className="w-3.5 h-3.5" />}
            onClick={() =>
              downloadBase64Image(
                result.imageData,
                result.mimeType,
                `${brandName || "brandify"}-${result.productId}-mockup.png`
              )
            }
          >
            Unduh
          </Button>
          <Button
            size="sm"
            variant="secondary"
            icon={<RefreshCw className="w-3.5 h-3.5" />}
            onClick={onRegenerate}
          >
            Buat Ulang
          </Button>
          <Button
            size="sm"
            variant="outline"
            icon={<Package className="w-3.5 h-3.5" />}
            onClick={onGenerateBrandPack}
          >
            Brand Pack
          </Button>
        </motion.div>
      )}

      {/* Try on another product */}
      {result && !loading && (
        <div className="space-y-2">
          <p className="text-xs text-text-secondary font-medium">
            Coba logo ini di produk lain
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_PRODUCTS.filter((p) => p.id !== result.productId).map((p) => (
              <button
                key={p.id}
                onClick={() => onChangeProduct(p.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-bg-card text-xs text-text-secondary hover:border-gold/30 hover:text-text-primary hover:bg-bg-elevated transition-all duration-150"
              >
                <span>{p.emoji}</span>
                {p.label}
                <ChevronRight className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
