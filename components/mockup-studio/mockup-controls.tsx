"use client";

import React from "react";
import { Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { getTemplateById } from "@/data/mockup-templates";
import type { MockupSettings, LogoSize, MockupEnvironment } from "@/types";

interface MockupControlsProps {
  settings: MockupSettings;
  onChange: (settings: MockupSettings) => void;
  onGenerate: () => void;
  loading: boolean;
}

const LOGO_SIZES: { value: LogoSize; label: string }[] = [
  { value: "small", label: "Kecil" },
  { value: "medium", label: "Sedang" },
  { value: "large", label: "Besar" },
];

const ENVIRONMENTS: { value: MockupEnvironment; label: string; icon: string }[] = [
  { value: "clean-studio", label: "Studio Bersih", icon: "◻" },
  { value: "lifestyle", label: "Lifestyle", icon: "☀" },
  { value: "premium", label: "Premium", icon: "✦" },
  { value: "minimal", label: "Minimal", icon: "○" },
  { value: "dark-studio", label: "Studio Gelap", icon: "◼" },
  { value: "outdoor", label: "Outdoor", icon: "⛅" },
];

export function MockupControls({ settings, onChange, onGenerate, loading }: MockupControlsProps) {
  const template = getTemplateById(settings.productId);

  function update<K extends keyof MockupSettings>(key: K, val: MockupSettings[K]) {
    onChange({ ...settings, [key]: val });
  }

  if (!template) return null;

  const availablePositions = template.supportedPositions.map((p) => ({
    value: p,
    label: p.replace("-", " ").replace(/^\w/, (c) => c.toUpperCase()),
  }));

  const availableEnvs = ENVIRONMENTS.filter((e) =>
    template.supportedEnvironments.includes(e.value)
  );

  return (
    <div className="space-y-6">
      {/* Product Color */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-text-secondary tracking-widest uppercase">
          Warna Produk
        </span>
        <div className="flex flex-wrap gap-2">
          {template.colorOptions.map((c) => (
            <button
              key={c.value}
              onClick={() => update("productColor", c.value)}
              title={c.label}
              className={cn(
                "w-8 h-8 rounded-full border-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
                settings.productColor === c.value
                  ? "border-gold scale-110 shadow-[0_0_0_3px_#C9A96E20]"
                  : "border-transparent hover:border-border-light hover:scale-105"
              )}
              style={{ backgroundColor: c.value }}
              aria-label={`Product color: ${c.label}`}
              aria-pressed={settings.productColor === c.value}
            />
          ))}
          {/* Custom color */}
          <div className="relative">
            <input
              type="color"
              value={settings.productColor}
              onChange={(e) => update("productColor", e.target.value)}
              className="opacity-0 absolute inset-0 w-8 h-8 cursor-pointer"
              title="Warna kustom"
              aria-label="Warna produk kustom"
            />
            <div
              className={cn(
                "w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-bold transition-all",
                "border-border hover:border-border-light bg-bg-elevated text-text-secondary"
              )}
            >
              +
            </div>
          </div>
        </div>
      </div>

      {/* Logo Size */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-text-secondary tracking-widest uppercase">
          Ukuran Logo
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {LOGO_SIZES.map((s) => (
            <button
              key={s.value}
              onClick={() => update("logoSize", s.value)}
              className={cn(
                "py-2 rounded-xl border text-xs font-medium transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
                settings.logoSize === s.value
                  ? "border-gold/60 bg-gold/10 text-text-primary"
                  : "border-border bg-bg-card text-text-secondary hover:border-border-light hover:bg-bg-elevated"
              )}
              aria-pressed={settings.logoSize === s.value}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Logo Position */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-text-secondary tracking-widest uppercase">
          Posisi Logo
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {availablePositions.map((p) => (
            <button
              key={p.value}
              onClick={() => update("logoPosition", p.value)}
              className={cn(
                "py-2 rounded-xl border text-xs font-medium transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
                settings.logoPosition === p.value
                  ? "border-gold/60 bg-gold/10 text-text-primary"
                  : "border-border bg-bg-card text-text-secondary hover:border-border-light hover:bg-bg-elevated"
              )}
              aria-pressed={settings.logoPosition === p.value}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Environment */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-text-secondary tracking-widest uppercase">
          Lingkungan
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {availableEnvs.map((e) => (
            <button
              key={e.value}
              onClick={() => update("environment", e.value)}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-medium transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
                settings.environment === e.value
                  ? "border-gold/60 bg-gold/10 text-text-primary"
                  : "border-border bg-bg-card text-text-secondary hover:border-border-light hover:bg-bg-elevated"
              )}
              aria-pressed={settings.environment === e.value}
            >
              <span className="text-xs leading-none">{e.icon}</span>
              {e.label}
            </button>
          ))}
        </div>
      </div>

      {/* Generate button */}
      <Button
        size="lg"
        className="w-full"
        onClick={onGenerate}
        loading={loading}
        icon={<Wand2 className="w-4 h-4" />}
      >
        {loading ? "Membuat..." : "Buat Mockup"}
      </Button>
    </div>
  );
}
