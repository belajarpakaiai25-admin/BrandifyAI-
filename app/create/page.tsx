"use client";

import React, { Suspense, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Upload, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/lib/context/app-context";
import { LogoForm } from "@/components/logo-generator/logo-form";
import { LogoResults } from "@/components/logo-generator/logo-results";
import { LogoUpload } from "@/components/logo-generator/logo-upload";
import { RecentCreations } from "@/components/recent-creations";
import {
  generateLogoConcepts,
  regenerateLogoConcept,
  type GeminiError,
} from "@/lib/ai/gemini";
import { saveRecentCreation } from "@/lib/storage/recent-creations";

import type { LogoFormData, LogoConcept, LogoSource } from "@/types";

type Tab = "ai" | "upload";
type Step = "form" | "results";

// ── Inner component uses useSearchParams — must be inside Suspense ─────────────
function CreatePageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { apiKey, isKeyValid, openKeyModal, setActiveLogo, setActiveBrandName } = useApp();

  const initialTab = (searchParams.get("tab") as Tab) || "ai";
  const [tab, setTab] = useState<Tab>(initialTab);
  const [step, setStep] = useState<Step>("form");

  const [formData, setFormData] = useState<LogoFormData | null>(null);
  const [concepts, setConcepts] = useState<LogoConcept[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<GeminiError | Error | null>(null);
  const [regeneratingIndex, setRegeneratingIndex] = useState<number | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function requireKey(): boolean {
    if (!isKeyValid || !apiKey) { openKeyModal(); return false; }
    return true;
  }

  const handleGenerate = useCallback(
    async (form: LogoFormData) => {
      if (!requireKey()) return;
      setFormData(form);
      setLoading(true);
      setError(null);
      setConcepts([]);
      setSelectedId(null);
      setStep("results");
      try {
        const results = await generateLogoConcepts(apiKey!, form, 4);
        setConcepts(results);
        if (results.length > 0) {
          await saveRecentCreation(form.brandName, results[0].imageData, results[0].mimeType);
        }
      } catch (err) {
        setError(err as GeminiError);
      } finally {
        setLoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [apiKey, isKeyValid]
  );

  const handleRegenerate = useCallback(
    async (index: number) => {
      if (!requireKey() || !formData) return;
      setRegeneratingIndex(index);
      setError(null);
      try {
        const newConcept = await regenerateLogoConcept(apiKey!, formData, index);
        setConcepts((prev) => {
          const updated = [...prev];
          updated[index] = newConcept;
          return updated;
        });
        if (selectedId === concepts[index]?.id) setSelectedId(newConcept.id);
      } catch (err) {
        setError(err as GeminiError);
      } finally {
        setRegeneratingIndex(null);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [apiKey, formData, concepts, selectedId]
  );

  const handleSelect = useCallback((concept: LogoConcept) => {
    setSelectedId((prev) => (prev === concept.id ? null : concept.id));
  }, []);

  const handleBrandify = useCallback(() => {
    const selected = concepts.find((c) => c.id === selectedId);
    if (!selected) return;
    const logo: LogoSource = {
      imageData: selected.imageData,
      mimeType: selected.mimeType,
      brandName: formData?.brandName,
      fromUpload: false,
    };
    setActiveLogo(logo);
    setActiveBrandName(formData?.brandName || "");
    router.push("/mockup-studio");
  }, [concepts, selectedId, formData, setActiveLogo, setActiveBrandName, router]);

  const handleUploadReady = useCallback(
    async (logo: LogoSource) => {
      setActiveLogo(logo);
      setActiveBrandName(logo.brandName || "");
      await saveRecentCreation(logo.brandName || "Uploaded Logo", logo.imageData, logo.mimeType);
      router.push("/mockup-studio");
    },
    [setActiveLogo, setActiveBrandName, router]
  );

  const handleRetry = useCallback(() => {
    if (formData) handleGenerate(formData);
  }, [formData, handleGenerate]);

  return (
    <div className="min-h-screen px-4 py-8 lg:px-8 lg:py-10 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary tracking-tight mb-2">
          Buat Brandmu
        </h1>
        <p className="text-text-secondary text-sm">
          Deskripsikan idemu dan biarkan AI mengubahnya menjadi identitas visual.
        </p>
      </div>

      {/* Tab switcher */}
      <div className="flex items-center gap-1 p-1 bg-bg-card border border-border rounded-xl w-fit mb-8">
        {(["ai", "upload"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => {
              setTab(t);
              if (t === "ai" && step === "results" && concepts.length === 0) setStep("form");
            }}
            className={cn(
              "flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all duration-150",
              tab === t
                ? "bg-bg-elevated text-text-primary border border-border shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            )}
          >
            {t === "ai" ? (
              <><Sparkles className="w-3.5 h-3.5" /> Buat dengan AI</>
            ) : (
              <><Upload className="w-3.5 h-3.5" /> Upload Logo Saya</>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {tab === "ai" ? (
              <motion.div key="ai" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.2 }}>
                {step === "form" ? (
                  <div className="bg-bg-card border border-border rounded-2xl p-6">
                    <h2 className="text-base font-semibold text-text-primary mb-5">Generator Logo</h2>
                    <LogoForm onGenerate={handleGenerate} loading={loading} />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <button
                      onClick={() => { setStep("form"); setConcepts([]); setError(null); }}
                      className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" /> Kembali ke form
                    </button>
                    <div className="bg-bg-card border border-border rounded-2xl p-6">
                      <LogoResults
                        concepts={concepts}
                        loading={loading}
                        error={error}
                        regeneratingIndex={regeneratingIndex}
                        brandName={formData?.brandName || ""}
                        onSelect={handleSelect}
                        onRegenerate={handleRegenerate}
                        onRetry={handleRetry}
                        onBrandify={handleBrandify}
                        onChangeKey={openKeyModal}
                        selectedId={selectedId}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div key="upload" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }}>
                <div className="bg-bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-base font-semibold text-text-primary mb-2">Upload Logo Kamu</h2>
                  <p className="text-sm text-text-secondary mb-6">
                    Sudah punya logo? Upload dan langsung ke mockup.
                  </p>
                  <LogoUpload onLogoReady={handleUploadReady} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-1">
          <RecentCreations />
        </div>
      </div>
    </div>
  );
}

// ── Page export wraps inner in Suspense (required by Next.js for useSearchParams) ──
export default function CreatePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-gold/30 border-t-gold animate-spin" />
      </div>
    }>
      <CreatePageInner />
    </Suspense>
  );
}
