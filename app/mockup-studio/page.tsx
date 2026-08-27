"use client";

import React, { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Upload } from "lucide-react";
import { useApp } from "@/lib/context/app-context";
import { generateMockup, type GeminiError } from "@/lib/ai/gemini";
import { getTemplateById } from "@/data/mockup-templates";
import { ProductSelector } from "@/components/mockup-studio/product-selector";
import { MockupControls } from "@/components/mockup-studio/mockup-controls";
import { MockupOutput } from "@/components/mockup-studio/mockup-output";
import { LogoPreviewStrip } from "@/components/mockup-studio/logo-preview-strip";
import { BrandPack } from "@/components/mockup-studio/brand-pack";
import { Button } from "@/components/ui/button";
import type { MockupSettings, MockupResult, ProductId } from "@/types";

const DEFAULT_SETTINGS: MockupSettings = {
  productId: "paper-cup",
  productColor: "#FFFFFF",
  logoSize: "medium",
  logoPosition: "center",
  environment: "premium",
};

export default function MockupStudioPage() {
  const router = useRouter();
  const { activeLogo, activeBrandName, apiKey, isKeyValid, openKeyModal } = useApp();

  const [settings, setSettings] = useState<MockupSettings>(DEFAULT_SETTINGS);
  const [result, setResult] = useState<MockupResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<GeminiError | Error | null>(null);
  const [showBrandPack, setShowBrandPack] = useState(false);

  // Sync default color when product changes
  useEffect(() => {
    const template = getTemplateById(settings.productId);
    if (template) {
      setSettings((prev) => ({
        ...prev,
        productColor: template.defaultColor,
        logoPosition: template.supportedPositions[0],
        environment: template.supportedEnvironments.includes("premium")
          ? "premium"
          : template.supportedEnvironments[0],
      }));
    }
  }, [settings.productId]);

  const handleGenerate = useCallback(async () => {
    if (!activeLogo) { router.push("/create"); return; }
    if (!isKeyValid || !apiKey) { openKeyModal(); return; }

    setLoading(true);
    setError(null);

    try {
      const mockup = await generateMockup(apiKey, activeLogo, settings, activeBrandName);
      setResult(mockup);
    } catch (err) {
      setError(err as GeminiError);
    } finally {
      setLoading(false);
    }
  }, [activeLogo, apiKey, isKeyValid, settings, activeBrandName, openKeyModal, router]);

  const handleProductChange = useCallback((id: ProductId) => {
    setSettings((prev) => ({ ...prev, productId: id }));
    setResult(null);
    setError(null);
  }, []);

  const handleSettingsChange = useCallback((newSettings: MockupSettings) => {
    setSettings(newSettings);
  }, []);

  // No logo — show empty state
  if (!activeLogo) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-sm text-center space-y-5"
        >
          <div className="w-16 h-16 rounded-2xl bg-bg-card border border-border flex items-center justify-center mx-auto">
            <span className="text-3xl">🎨</span>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text-primary mb-2">
              Pilih atau upload logo dulu.
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Buat logo dengan AI atau upload milikmu untuk mulai memvisualisasikan brandmu.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <Button
              onClick={() => router.push("/create")}
              icon={<Sparkles className="w-4 h-4" />}
            >
              Buat dengan AI
            </Button>
            <Button
              variant="secondary"
              onClick={() => router.push("/create?tab=upload")}
              icon={<Upload className="w-4 h-4" />}
            >
              Upload Logo
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen flex flex-col">
        {/* Page header */}
        <div className="px-4 lg:px-8 py-6 border-b border-border flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-xl font-semibold text-text-primary tracking-tight">
              Mockup Studio
            </h1>
            <p className="text-sm text-text-secondary mt-0.5">
              Visualisasikan brandmu di produk nyata.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            icon={<span className="text-sm">📦</span>}
            onClick={() => {
              if (!isKeyValid || !apiKey) { openKeyModal(); return; }
              setShowBrandPack(true);
            }}
          >
            Buat Brand Pack
          </Button>
        </div>

        {/* 3-column layout */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[220px_1fr_260px] gap-0 divide-y lg:divide-y-0 lg:divide-x divide-border">

          {/* ── Left: Product Selector ── */}
          <aside className="p-4 overflow-y-auto max-h-[calc(100vh-120px)] lg:max-h-none">
            <p className="text-xs font-semibold text-text-secondary tracking-widest uppercase mb-3">
              Produk
            </p>
            <ProductSelector
              selectedId={settings.productId}
              onSelect={handleProductChange}
            />
          </aside>

          {/* ── Center: Output ── */}
          <main className="p-4 lg:p-6 flex flex-col gap-4">
            {/* Active logo strip */}
            <LogoPreviewStrip
              logo={activeLogo}
              brandName={activeBrandName}
              onChangeLogo={() => router.push("/create")}
            />

            <MockupOutput
              result={result}
              loading={loading}
              error={error}
              brandName={activeBrandName}
              onRegenerate={handleGenerate}
              onRetry={handleGenerate}
              onChangeKey={openKeyModal}
              onChangeProduct={handleProductChange}
              onGenerateBrandPack={() => setShowBrandPack(true)}
            />
          </main>

          {/* ── Right: Controls ── */}
          <aside className="p-4 overflow-y-auto max-h-[calc(100vh-120px)] lg:max-h-none">
            <p className="text-xs font-semibold text-text-secondary tracking-widest uppercase mb-4">
              Kustomisasi
            </p>
            <MockupControls
              settings={settings}
              onChange={handleSettingsChange}
              onGenerate={handleGenerate}
              loading={loading}
            />
          </aside>
        </div>
      </div>

      {/* Brand Pack modal */}
      <AnimatePresence>
        {showBrandPack && apiKey && (
          <BrandPack
            logo={activeLogo}
            brandName={activeBrandName}
            apiKey={apiKey}
            onClose={() => setShowBrandPack(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
