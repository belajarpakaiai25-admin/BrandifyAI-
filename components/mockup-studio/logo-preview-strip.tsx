"use client";

import React from "react";
import { ImageIcon, ArrowRight } from "lucide-react";
import { toDataURL } from "@/lib/utils";
import type { LogoSource } from "@/types";

interface LogoPreviewStripProps {
  logo: LogoSource | null;
  brandName: string;
  onChangeLogo: () => void;
}

export function LogoPreviewStrip({ logo, brandName, onChangeLogo }: LogoPreviewStripProps) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl border border-border bg-bg-card">
      {/* Logo thumbnail */}
      <div className="w-12 h-12 rounded-lg border border-border bg-bg-elevated flex items-center justify-center shrink-0 overflow-hidden"
        style={{
          backgroundImage: logo
            ? undefined
            : "radial-gradient(circle, #2A2A2A 1px, transparent 1px)",
          backgroundSize: "8px 8px",
        }}
      >
        {logo ? (
          <img
            src={toDataURL(logo.imageData, logo.mimeType)}
            alt={brandName || "Logo"}
            className="w-full h-full object-contain p-1"
          />
        ) : (
          <ImageIcon className="w-5 h-5 text-text-muted" />
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-text-primary truncate">
          {brandName || (logo ? "Uploaded Logo" : "No logo selected")}
        </p>
        <p className="text-[11px] text-text-secondary">
          {logo
            ? logo.fromUpload
              ? "Logo yang diupload"
              : "Logo hasil AI"
            : "Pilih logo untuk memulai"}
        </p>
      </div>

      {/* Change link */}
      <button
        onClick={onChangeLogo}
        className="flex items-center gap-1 text-xs text-gold hover:text-gold-light transition-colors shrink-0"
      >
        {logo ? "Ganti" : "Pilih"}
        <ArrowRight className="w-3 h-3" />
      </button>
    </div>
  );
}
