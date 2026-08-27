"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Upload, Sparkles } from "lucide-react";
import { HeroScene } from "@/components/three/hero-scene";

const FADE_UP = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

const PRODUCT_TAGS = [
  "Gelas Kertas", "Botol", "Kemasan", "Kaos",
  "Papan Toko", "Kartu Nama", "Hoodie", "Pouch",
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-20">
      {/* Three.js background scene */}
      <div className="absolute inset-0 pointer-events-none">
        <HeroScene className="relative w-full h-full" />
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-bg-primary opacity-90" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg-primary to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Eyebrow badge */}
        <motion.div
          custom={0}
          variants={FADE_UP}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-gold text-xs font-medium tracking-wide"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Visualisasi Brand Bertenaga AI
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          variants={FADE_UP}
          initial="hidden"
          animate="show"
          className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-text-primary tracking-tight leading-[1.08] mb-6"
        >
          Lihat Brandmu{" "}
          <span className="text-gold">Sebelum</span>{" "}
          Ada.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={2}
          variants={FADE_UP}
          initial="hidden"
          animate="show"
          className="text-lg sm:text-xl text-text-secondary leading-relaxed max-w-xl mx-auto mb-10"
        >
          Ubah ide menjadi logo, lalu lihat bagaimana brandmu terlihat di
          produk nyata, kemasan, pakaian, dan masih banyak lagi.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={3}
          variants={FADE_UP}
          initial="hidden"
          animate="show"
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link
            href="/create"
            className="group inline-flex items-center gap-2.5 h-13 px-7 py-3.5 rounded-xl bg-gold text-bg-primary text-sm font-semibold hover:bg-gold-light active:scale-[0.98] transition-all duration-150 shadow-lg shadow-gold/10"
          >
            <Sparkles className="w-4 h-4" />
            Buat Brand Saya
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <Link
            href="/create?tab=upload"
            className="inline-flex items-center gap-2.5 h-13 px-7 py-3.5 rounded-xl border border-border bg-bg-secondary text-text-primary text-sm font-semibold hover:border-border-light hover:bg-bg-elevated active:scale-[0.98] transition-all duration-150"
          >
            <Upload className="w-4 h-4 text-text-secondary" />
            Pakai Logo Saya
          </Link>
        </motion.div>

        {/* Product tags */}
        <motion.div
          custom={4}
          variants={FADE_UP}
          initial="hidden"
          animate="show"
          className="mt-12 flex flex-wrap items-center justify-center gap-2"
        >
          {PRODUCT_TAGS.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full border border-border bg-bg-card text-text-secondary text-xs"
            >
              {tag}
            </span>
          ))}
          <span className="text-xs text-text-muted">+ lainnya</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="text-[10px] text-text-muted tracking-widest uppercase">Gulir</span>
        <div className="w-px h-8 bg-gradient-to-b from-border to-transparent" />
      </motion.div>
    </section>
  );
}
