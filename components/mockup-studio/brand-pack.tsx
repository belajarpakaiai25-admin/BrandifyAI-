"use client";

import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Package, X, Download, CheckCircle2, XCircle, Loader2, RefreshCw } from "lucide-react";
import { cn, toDataURL, downloadBase64Image } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/loading-state";
import { generateBrandPackItem } from "@/lib/ai/gemini";
import { getTemplateById, BRAND_PACK_PRODUCTS } from "@/data/mockup-templates";
import type { LogoSource, BrandPackItem, BrandPackStatus } from "@/types";

interface BrandPackProps {
  logo: LogoSource;
  brandName: string;
  apiKey: string;
  onClose: () => void;
}

function StatusIcon({ status }: { status: BrandPackStatus }) {
  if (status === "generating") return <Loader2 className="w-4 h-4 text-gold animate-spin" />;
  if (status === "done") return <CheckCircle2 className="w-4 h-4 text-green-400" />;
  if (status === "failed") return <XCircle className="w-4 h-4 text-red-400" />;
  return <div className="w-4 h-4 rounded-full border border-border" />;
}

export function BrandPack({ logo, brandName, apiKey, onClose }: BrandPackProps) {
  const [items, setItems] = useState<BrandPackItem[]>(
    BRAND_PACK_PRODUCTS.map((id) => ({ productId: id as BrandPackItem["productId"], status: "pending" }))
  );
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const doneCount = items.filter((i) => i.status === "done").length;
  const progress = (doneCount / items.length) * 100;

  const handleGenerate = useCallback(async () => {
    setStarted(true);
    setFinished(false);

    // Reset all to pending
    setItems((prev) => prev.map((i) => ({ ...i, status: "pending", imageData: undefined, error: undefined })));

    // Generate sequentially — no concurrent flood
    for (let idx = 0; idx < BRAND_PACK_PRODUCTS.length; idx++) {
      const productId = BRAND_PACK_PRODUCTS[idx];

      setItems((prev) =>
        prev.map((item, i) =>
          i === idx ? { ...item, status: "generating" } : item
        )
      );

      try {
        const result = await generateBrandPackItem(apiKey, logo, productId, brandName);
        setItems((prev) =>
          prev.map((item, i) =>
            i === idx
              ? { ...item, status: "done", imageData: result.imageData, mimeType: result.mimeType }
              : item
          )
        );
      } catch {
        setItems((prev) =>
          prev.map((item, i) =>
            i === idx ? { ...item, status: "failed", error: "Generation failed" } : item
          )
        );
      }
    }

    setFinished(true);
  }, [apiKey, logo, brandName]);

  const handleDownloadAll = useCallback(() => {
    items
      .filter((i) => i.status === "done" && i.imageData && i.mimeType)
      .forEach((item) => {
        downloadBase64Image(
          item.imageData!,
          item.mimeType!,
          `${brandName || "brand"}-${item.productId}.png`
        );
      });
  }, [items, brandName]);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl bg-bg-secondary border border-border rounded-2xl overflow-hidden shadow-2xl z-10"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
              <Package className="w-4 h-4 text-gold" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-text-primary">Brand Pack</h3>
              <p className="text-xs text-text-secondary">
                {brandName || "Brandmu"} di 6 produk
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
            aria-label="Tutup Brand Pack"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress */}
        {started && (
          <div className="px-6 py-3 border-b border-border bg-bg-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-text-secondary">
                {finished ? "Brand Pack selesai" : "Membuat aset brand..."}
              </span>
              <span className="text-xs text-gold font-medium">
                {doneCount}/{items.length}
              </span>
            </div>
            <ProgressBar progress={progress} />
          </div>
        )}

        {/* Product grid */}
        <div className="p-6 grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[55vh] overflow-y-auto">
          {items.map((item) => {
            const template = getTemplateById(item.productId);
            return (
              <div
                key={item.productId}
                className={cn(
                  "rounded-xl border overflow-hidden transition-all duration-200",
                  item.status === "done"
                    ? "border-green-900/40 bg-bg-card"
                    : item.status === "failed"
                    ? "border-red-900/30 bg-bg-card"
                    : item.status === "generating"
                    ? "border-gold/30 bg-gold/5"
                    : "border-border bg-bg-card"
                )}
              >
                {/* Image area */}
                <div className="aspect-square relative flex items-center justify-center bg-bg-elevated">
                  {item.status === "done" && item.imageData && item.mimeType ? (
                    <img
                      src={toDataURL(item.imageData, item.mimeType)}
                      alt={template?.name}
                      className="w-full h-full object-contain p-2"
                    />
                  ) : item.status === "generating" ? (
                    <div className="flex flex-col items-center gap-2">
                      <Loader2 className="w-6 h-6 text-gold animate-spin" />
                      <p className="text-[10px] text-text-muted">Membuat...</p>
                    </div>
                  ) : item.status === "failed" ? (
                    <div className="flex flex-col items-center gap-1.5 px-3 text-center">
                      <XCircle className="w-5 h-5 text-red-400" />
                      <p className="text-[10px] text-red-400">Gagal</p>
                    </div>
                  ) : (
                    <span className="text-2xl opacity-30">{template?.emoji}</span>
                  )}
                </div>

                {/* Label row */}
                <div className="flex items-center justify-between px-2.5 py-2 border-t border-border">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-sm shrink-0">{template?.emoji}</span>
                    <span className="text-xs text-text-secondary truncate">{template?.name}</span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <StatusIcon status={item.status} />
                    {item.status === "done" && item.imageData && item.mimeType && (
                      <button
                        onClick={() =>
                          downloadBase64Image(
                            item.imageData!,
                            item.mimeType!,
                            `${brandName || "brand"}-${item.productId}.png`
                          )
                        }
                        title="Download"
                        className="w-6 h-6 rounded flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
                        aria-label={`Unduh ${template?.name}`}
                      >
                        <Download className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-border bg-bg-card">
          {!started ? (
            <>
              <p className="text-xs text-text-secondary">
                Menghasilkan 6 mockup secara berurutan menggunakan kuota Gemini-mu.
              </p>
              <Button size="md" onClick={handleGenerate} icon={<Package className="w-4 h-4" />}>
                Buat Brand Pack
              </Button>
            </>
          ) : finished ? (
            <>
              <p className="text-xs text-text-secondary">
                {doneCount} dari {items.length} berhasil dibuat.
              </p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleGenerate}
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                >
                  Buat Ulang
                </Button>
                {doneCount > 0 && (
                  <Button
                    size="sm"
                    onClick={handleDownloadAll}
                    icon={<Download className="w-3.5 h-3.5" />}
                  >
                    Unduh Semua
                  </Button>
                )}
              </div>
            </>
          ) : (
            <p className="text-xs text-text-secondary">
              Membuat {items.find((i) => i.status === "generating") &&
                getTemplateById(items.find((i) => i.status === "generating")!.productId)?.name}
              ...
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
