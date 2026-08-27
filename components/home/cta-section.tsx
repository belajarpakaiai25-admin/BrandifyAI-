"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Upload } from "lucide-react";

export function CtaSection() {
  return (
    <section className="px-6 py-24 border-t border-border">
      <div className="max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs text-gold font-medium tracking-widest uppercase mb-4"
        >
          Siap?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-text-primary tracking-tight leading-tight mb-6"
        >
          Lihat brandmu sebelum
          <br />
          <span className="text-gold">memproduksi apa pun.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-text-secondary text-lg mb-10 leading-relaxed"
        >
          Buat logo dengan AI atau upload milikmu, lalu visualisasikan
          brandmu secara instan di produk nyata, kemasan, pakaian, dan masih banyak lagi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link
            href="/create"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gold text-bg-primary text-sm font-semibold hover:bg-gold-light active:scale-[0.98] transition-all duration-150"
          >
            <Sparkles className="w-4 h-4" />
            Buat Brand Saya
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/create?tab=upload"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl border border-border text-text-primary text-sm font-semibold hover:border-border-light hover:bg-bg-elevated active:scale-[0.98] transition-all duration-150"
          >
            <Upload className="w-4 h-4 text-text-secondary" />
            Upload Logo Saya
          </Link>
        </motion.div>

        {/* Trust note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-xs text-text-muted"
        >
          Membutuhkan Gemini API Key milikmu · Tanpa akun · Gratis digunakan
        </motion.p>
      </div>
    </section>
  );
}
