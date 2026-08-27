"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Upload, Layers, Download } from "lucide-react";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Deskripsikan Brandmu",
    body: "Ceritakan nama brand, industri, dan gaya yang kamu inginkan. Gemini AI menghasilkan beberapa konsep logo dalam hitungan detik.",
  },
  {
    icon: Upload,
    title: "Atau Upload Logomu",
    body: "Sudah punya logo? Upload langsung dan lewati ke mockup studio.",
  },
  {
    icon: Layers,
    title: "Visualisasikan di Produk",
    body: "Lihat logomu di gelas, botol, kemasan, pakaian, papan toko, dan lainnya — semua dirender secara realistis.",
  },
  {
    icon: Download,
    title: "Unduh & Gunakan",
    body: "Ekspor logo dan mockupmu. Tunjukkan ke klien, validasi ide, atau siapkan untuk produksi — sebelum keluar biaya.",
  },
];

export function FeatureStrip() {
  return (
    <section className="px-6 py-20 border-t border-border">
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs text-gold font-medium tracking-widest uppercase text-center mb-12"
        >
          Cara Kerja
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col gap-4 p-6 rounded-2xl border border-border bg-bg-card hover:border-border-light hover:bg-bg-elevated transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/15 flex items-center justify-center group-hover:bg-gold/15 transition-colors">
                <f.icon className="w-4.5 h-4.5 text-gold" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text-primary mb-1.5">{f.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{f.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
