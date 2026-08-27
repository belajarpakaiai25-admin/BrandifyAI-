"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Trash2, ArrowRight, ImageIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { toDataURL, formatDate } from "@/lib/utils";
import { useApp } from "@/lib/context/app-context";
import {
  getRecentCreationsMeta,
  getRecentCreationImage,
  deleteRecentCreation,
} from "@/lib/storage/recent-creations";
import type { RecentCreation, LogoSource } from "@/types";

interface EnrichedCreation extends RecentCreation {
  imageUrl?: string;
  imageMime?: string;
}

export function RecentCreations() {
  const router = useRouter();
  const { setActiveLogo, setActiveBrandName } = useApp();
  const [creations, setCreations] = useState<EnrichedCreation[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const meta = getRecentCreationsMeta();
    const enriched: EnrichedCreation[] = await Promise.all(
      meta.map(async (c) => {
        const img = await getRecentCreationImage(c.logoPreviewId);
        return {
          ...c,
          imageUrl: img ? toDataURL(img.imageData, img.mimeType) : undefined,
          imageMime: img?.mimeType,
        };
      })
    );
    setCreations(enriched);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = useCallback(
    async (id: string, e: React.MouseEvent) => {
      e.stopPropagation();
      await deleteRecentCreation(id);
      setCreations((prev) => prev.filter((c) => c.id !== id));
    },
    []
  );

  const handleOpen = useCallback(
    async (creation: EnrichedCreation) => {
      if (!creation.imageUrl) return;
      // Get raw base64
      const img = await getRecentCreationImage(creation.logoPreviewId);
      if (!img) return;
      const logo: LogoSource = {
        imageData: img.imageData,
        mimeType: img.mimeType,
        brandName: creation.brandName,
        fromUpload: false,
      };
      setActiveLogo(logo);
      setActiveBrandName(creation.brandName);
      router.push("/mockup-studio");
    },
    [setActiveLogo, setActiveBrandName, router]
  );

  return (
    <div className="bg-bg-card border border-border rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-border">
        <Clock className="w-4 h-4 text-text-secondary" />
        <h3 className="text-sm font-semibold text-text-primary">Kreasi Terbaru</h3>
      </div>

      {/* Content */}
      {loading ? (
        <div className="p-4 space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-14 rounded-xl bg-bg-elevated animate-pulse" />
          ))}
        </div>
      ) : creations.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-10 px-4 text-center">
          <div className="w-10 h-10 rounded-xl bg-bg-elevated border border-border flex items-center justify-center">
            <ImageIcon className="w-5 h-5 text-text-muted" />
          </div>
          <p className="text-sm text-text-secondary">Kreasi kamu akan muncul di sini.</p>
        </div>
      ) : (
        <div className="p-2 space-y-1 max-h-[420px] overflow-y-auto">
          <AnimatePresence initial={false}>
            {creations.map((creation) => (
              <motion.div
                key={creation.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8, height: 0 }}
                transition={{ duration: 0.2 }}
              >
                <button
                  onClick={() => handleOpen(creation)}
                  className="group w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-bg-elevated transition-all duration-150 text-left"
                >
                  {/* Thumbnail */}
                  <div className="w-10 h-10 rounded-lg border border-border bg-bg-primary shrink-0 overflow-hidden flex items-center justify-center"
                    style={{
                      backgroundImage: creation.imageUrl ? undefined : "radial-gradient(circle, #2A2A2A 1px, transparent 1px)",
                      backgroundSize: "6px 6px",
                    }}
                  >
                    {creation.imageUrl ? (
                      <img
                        src={creation.imageUrl}
                        alt={creation.brandName}
                        className="w-full h-full object-contain p-0.5"
                      />
                    ) : (
                      <ImageIcon className="w-4 h-4 text-text-muted" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-text-primary truncate leading-tight">
                      {creation.brandName || "Brand Tanpa Nama"}
                    </p>
                    <p className="text-[11px] text-text-muted mt-0.5">
                      {formatDate(creation.createdAt)}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    <ArrowRight className="w-3.5 h-3.5 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                    <button
                      onClick={(e) => handleDelete(creation.id, e)}
                      className="w-6 h-6 rounded flex items-center justify-center text-text-muted hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                      aria-label={`Hapus ${creation.brandName}`}
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
