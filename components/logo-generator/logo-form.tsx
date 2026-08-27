"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import type { LogoFormData, LogoStyle, LogoType, Industry } from "@/types";

const INDUSTRIES: { value: Industry; label: string; icon: string }[] = [
  { value: "coffee", label: "Kopi", icon: "☕" },
  { value: "food-beverage", label: "Makanan & Minuman", icon: "🍽️" },
  { value: "fashion", label: "Fashion", icon: "👗" },
  { value: "skincare", label: "Skincare", icon: "🌿" },
  { value: "beauty", label: "Kecantikan", icon: "💄" },
  { value: "technology", label: "Teknologi", icon: "💻" },
  { value: "retail", label: "Retail", icon: "🏪" },
  { value: "fitness", label: "Kebugaran", icon: "🏋️" },
  { value: "automotive", label: "Otomotif", icon: "🚗" },
  { value: "education", label: "Pendidikan", icon: "📚" },
  { value: "creative", label: "Kreatif", icon: "🎨" },
  { value: "other", label: "Lainnya", icon: "✦" },
];

const STYLES: { value: LogoStyle; label: string; description: string }[] = [
  { value: "minimal", label: "Minimal", description: "Bersih & sederhana" },
  { value: "modern", label: "Modern", description: "Kontemporer & seimbang" },
  { value: "luxury", label: "Mewah", description: "Elegan & premium" },
  { value: "bold", label: "Tegas", description: "Kuat & berkesan" },
  { value: "playful", label: "Ceria", description: "Ramah & ekspresif" },
  { value: "vintage", label: "Vintage", description: "Klasik & nostalgia" },
  { value: "elegant", label: "Elegan", description: "Anggun & halus" },
  { value: "organic", label: "Organik", description: "Alami & mengalir" },
];

const LOGO_TYPES: { value: LogoType; label: string; icon: string }[] = [
  { value: "symbol-text", label: "Simbol + Teks", icon: "◎" },
  { value: "wordmark", label: "Wordmark", icon: "Aa" },
  { value: "monogram", label: "Monogram", icon: "AB" },
  { value: "emblem", label: "Emblem", icon: "⬡" },
  { value: "mascot", label: "Maskot", icon: "★" },
];

const DEFAULT_FORM: LogoFormData = {
  brandName: "",
  description: "",
  industry: "coffee",
  style: "minimal",
  logoType: "symbol-text",
  colorPreference: "ai",
  primaryColor: "",
  secondaryColor: "",
};

interface LogoFormProps {
  onGenerate: (form: LogoFormData) => void;
  loading: boolean;
}

export function LogoForm({ onGenerate, loading }: LogoFormProps) {
  const [form, setForm] = useState<LogoFormData>(DEFAULT_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof LogoFormData, string>>>({});

  function update<K extends keyof LogoFormData>(key: K, value: LogoFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): boolean {
    const newErrors: typeof errors = {};
    if (!form.brandName.trim()) newErrors.brandName = "Nama brand wajib diisi.";
    if (!form.description.trim()) newErrors.description = "Ceritakan sedikit tentang brandmu.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onGenerate(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Brand Name */}
      <Input
        label="Nama Brand"
        placeholder="mis. KOPINUSA"
        value={form.brandName}
        onChange={(e) => update("brandName", e.target.value)}
        error={errors.brandName}
        required
        maxLength={60}
      />

      {/* Description */}
      <Textarea
        label="Deskripsikan Brandmu"
        placeholder="Brand kopi premium Indonesia terinspirasi dari budaya kopi lokal dengan identitas yang bersih dan kontemporer."
        value={form.description}
        onChange={(e) => update("description", e.target.value)}
        error={errors.description}
        required
        rows={3}
        maxLength={400}
        hint={`${form.description.length}/400`}
      />

      {/* Industry */}
      <div className="space-y-2">
        <span className="text-sm font-medium text-text-primary">Industri</span>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          {INDUSTRIES.map((ind) => (
            <button
              key={ind.value}
              type="button"
              onClick={() => update("industry", ind.value)}
              className={cn(
                "flex flex-col items-center gap-1.5 px-2 py-3 rounded-xl border text-xs font-medium transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
                form.industry === ind.value
                  ? "border-gold/60 bg-gold/10 text-text-primary"
                  : "border-border bg-bg-card text-text-secondary hover:border-border-light hover:bg-bg-elevated"
              )}
            >
              <span className="text-xl leading-none">{ind.icon}</span>
              <span className="leading-tight text-center">{ind.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Logo Style */}
      <div className="space-y-2">
        <span className="text-sm font-medium text-text-primary">Gaya Logo</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {STYLES.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => update("style", s.value)}
              className={cn(
                "flex flex-col items-start gap-0.5 px-4 py-3 rounded-xl border text-sm transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
                form.style === s.value
                  ? "border-gold/60 bg-gold/10 text-text-primary"
                  : "border-border bg-bg-card text-text-secondary hover:border-border-light hover:bg-bg-elevated"
              )}
            >
              <span className="font-medium text-sm">{s.label}</span>
              <span className="text-xs text-text-secondary">{s.description}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Logo Type */}
      <div className="space-y-2">
        <span className="text-sm font-medium text-text-primary">Tipe Logo</span>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {LOGO_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => update("logoType", t.value)}
              className={cn(
                "flex flex-col items-center gap-2 px-3 py-4 rounded-xl border text-xs font-medium transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
                form.logoType === t.value
                  ? "border-gold/60 bg-gold/10 text-text-primary"
                  : "border-border bg-bg-card text-text-secondary hover:border-border-light hover:bg-bg-elevated"
              )}
            >
              <span className="text-lg font-bold text-text-secondary">{t.icon}</span>
              <span className="text-center leading-tight">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Color Preference */}
      <div className="space-y-2">
        <span className="text-sm font-medium text-text-primary">Preferensi Warna</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {[
            { value: "ai", label: "Biarkan AI Memilih", sub: "Palet optimal untuk brandmu" },
            { value: "custom", label: "Warna Kustom", sub: "Pilih warna utamamu" },
            { value: "mono", label: "Monokrom", sub: "Hitam, putih, dan abu-abu" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => update("colorPreference", opt.value)}
              className={cn(
                "flex flex-col items-start gap-0.5 px-4 py-3.5 rounded-xl border text-sm transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
                form.colorPreference === opt.value
                  ? "border-gold/60 bg-gold/10 text-text-primary"
                  : "border-border bg-bg-card text-text-secondary hover:border-border-light hover:bg-bg-elevated"
              )}
            >
              <span className="font-medium">{opt.label}</span>
              <span className="text-xs text-text-secondary">{opt.sub}</span>
            </button>
          ))}
        </div>

        {/* Custom color pickers */}
        {form.colorPreference === "custom" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="grid grid-cols-2 gap-3 pt-2"
          >
            <div className="space-y-1.5">
              <label className="text-xs text-text-secondary">Warna Utama</label>
              <div className="flex items-center gap-2 h-11 px-3 bg-bg-card border border-border rounded-xl">
                <input
                  type="color"
                  value={form.primaryColor || "#000000"}
                  onChange={(e) => update("primaryColor", e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                  aria-label="Warna utama"
                />
                <span className="text-sm text-text-secondary font-mono">
                  {form.primaryColor || "#000000"}
                </span>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-text-secondary">Warna Sekunder</label>
              <div className="flex items-center gap-2 h-11 px-3 bg-bg-card border border-border rounded-xl">
                <input
                  type="color"
                  value={form.secondaryColor || "#FFFFFF"}
                  onChange={(e) => update("secondaryColor", e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                  aria-label="Warna sekunder"
                />
                <span className="text-sm text-text-secondary font-mono">
                  {form.secondaryColor || "#FFFFFF"}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Submit */}
      <div className="pt-2">
        <Button
          type="submit"
          size="lg"
          loading={loading}
          className="w-full"
          icon={<Sparkles className="w-4 h-4" />}
        >
          {loading ? "Membuat..." : "Buat Konsep Logo"}
        </Button>
        <p className="text-xs text-text-muted text-center mt-3">
          Menghasilkan 4 konsep logo · Menggunakan kuota Gemini-mu
        </p>
      </div>
    </form>
  );
}
