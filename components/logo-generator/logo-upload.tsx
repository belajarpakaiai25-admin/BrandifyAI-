"use client";

import React, { useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, ImageIcon, ArrowRight, AlertCircle } from "lucide-react";
import { cn, compressImageIfNeeded, toDataURL } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { LogoSource } from "@/types";

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
const MAX_SIZE_MB = 10;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

interface LogoUploadProps {
  onLogoReady: (logo: LogoSource) => void;
}

export function LogoUpload({ onLogoReady }: LogoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState<{ url: string; name: string } | null>(null);
  const [logo, setLogo] = useState<LogoSource | null>(null);
  const [brandName, setBrandName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const processFile = useCallback(async (file: File) => {
    setError(null);

    // Validate type
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Silakan upload file PNG, JPG, JPEG, atau WEBP.");
      return;
    }

    // Validate size
    if (file.size > MAX_SIZE_BYTES) {
      setError(`File terlalu besar. Ukuran maksimal ${MAX_SIZE_MB}MB.`);
      return;
    }

    setProcessing(true);
    try {
      const { base64, mimeType } = await compressImageIfNeeded(file);
      const logoSource: LogoSource = {
        imageData: base64,
        mimeType,
        fromUpload: true,
      };
      setLogo(logoSource);
      setPreview({ url: toDataURL(base64, mimeType), name: file.name });

      // Auto-fill brand name from filename (strip extension, clean up)
      if (!brandName) {
        const nameFromFile = file.name
          .replace(/\.[^/.]+$/, "")
          .replace(/[-_]/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase())
          .trim();
        setBrandName(nameFromFile);
      }
    } catch {
      setError("Tidak bisa memproses gambar ini. Coba file lain.");
    } finally {
      setProcessing(false);
    }
  }, [brandName]);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      processFile(files[0]);
    },
    [processFile]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  };

  const clearPreview = () => {
    setPreview(null);
    setLogo(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleSubmit = () => {
    if (!logo) return;
    onLogoReady({ ...logo, brandName: brandName.trim() || undefined });
  };

  return (
    <div className="space-y-5">
      {/* Drop zone */}
      <AnimatePresence mode="wait">
        {!preview ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={() => setDragging(false)}
              onClick={() => inputRef.current?.click()}
              className={cn(
                "relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-200 min-h-[240px]",
                dragging
                  ? "border-gold/60 bg-gold/5 scale-[1.01]"
                  : "border-border hover:border-border-light hover:bg-bg-elevated bg-bg-card"
              )}
              role="button"
              tabIndex={0}
              aria-label="Upload file logo"
              onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".png,.jpg,.jpeg,.webp"
                className="sr-only"
                onChange={(e) => handleFiles(e.target.files)}
                aria-label="Choose logo file"
              />

              {processing ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-10 h-10 rounded-full border-2 border-gold/30 border-t-gold animate-spin" />
                  <p className="text-sm text-text-secondary">Memproses...</p>
                </div>
              ) : (
                <>
                  <div
                    className={cn(
                      "w-14 h-14 rounded-2xl border flex items-center justify-center transition-colors",
                      dragging
                        ? "border-gold/40 bg-gold/10"
                        : "border-border bg-bg-elevated"
                    )}
                  >
                    <Upload
                      className={cn(
                        "w-6 h-6 transition-colors",
                        dragging ? "text-gold" : "text-text-secondary"
                      )}
                    />
                  </div>

                  <div className="text-center px-6">
                    <p className="text-sm font-medium text-text-primary mb-1">
                      {dragging ? "Lepaskan logomu di sini" : "Seret & lepaskan logomu"}
                    </p>
                    <p className="text-xs text-text-secondary">
                      atau klik untuk telusuri · PNG, JPG, WEBP · maks {MAX_SIZE_MB}MB
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-text-muted">
                    <span className="px-2 py-0.5 rounded bg-bg-card border border-border">PNG</span>
                    <span className="px-2 py-0.5 rounded bg-bg-card border border-border">JPG</span>
                    <span className="px-2 py-0.5 rounded bg-bg-card border border-border">JPEG</span>
                    <span className="px-2 py-0.5 rounded bg-bg-card border border-border">WEBP</span>
                  </div>
                </>
              )}
            </div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2.5 mt-3 p-3 rounded-xl bg-red-950/20 border border-red-900/30"
              >
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <p className="text-xs text-red-300">{error}</p>
              </motion.div>
            )}
          </motion.div>
        ) : (
          /* Preview */
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative rounded-2xl border border-gold/30 bg-bg-card overflow-hidden"
          >
            {/* Clear button */}
            <button
              onClick={clearPreview}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-lg bg-bg-primary/80 border border-border flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
              aria-label="Hapus logo"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Image */}
            <div className="flex items-center justify-center min-h-[200px] p-8 bg-[#1A1A1A]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #2A2A2A 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            >
              <img
                src={preview.url}
                alt="Uploaded logo preview"
                className="max-h-48 max-w-full object-contain drop-shadow-2xl"
              />
            </div>

            {/* File info */}
            <div className="flex items-center gap-3 px-4 py-3 border-t border-border bg-bg-elevated">
              <ImageIcon className="w-4 h-4 text-text-secondary shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-text-primary font-medium truncate">{preview.name}</p>                <p className="text-[11px] text-text-secondary">Siap digunakan</p>
              </div>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tip about transparency */}
      {!preview && (
        <p className="text-xs text-text-muted text-center">
          Tips: PNG dengan latar belakang transparan paling optimal untuk mockup
        </p>
      )}

      {/* Brand name + CTA */}
      {logo && preview && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="space-y-4"
        >
          <Input
            label="Nama Brand"
            placeholder="mis. KOPINUSA"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            maxLength={60}
            hint="Digunakan di prompt mockup dan riwayat kreasi"
          />
          <Button
            size="lg"
            className="w-full"
            onClick={handleSubmit}
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="right"
          >
            Gunakan Logo Ini →
          </Button>
          <p className="text-xs text-text-muted text-center">
            Kamu akan diarahkan ke Mockup Studio
          </p>
        </motion.div>
      )}
    </div>
  );
}
