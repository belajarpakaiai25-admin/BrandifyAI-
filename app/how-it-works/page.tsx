"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ArrowDown } from "lucide-react";

const STEPS = [
  {
    number: "01",
    label: "BUAT",
    title: "Deskripsikan brandmu.",
    description:
      "Ceritakan nama brand, industri, dan gaya yang kamu inginkan ke Brandify AI. Tambahkan deskripsi singkat — semakin banyak konteks, semakin baik hasilnya.",
    example: {
      label: "Contoh brief",
      content:
        "Brand: KOPINUSA · Kopi premium Indonesia · Gaya: Minimal, modern, mewah · Warna: Hitam dan krem",
    },
    color: "from-gold/10 to-transparent",
    accent: "border-gold/30",
  },
  {
    number: "02",
    label: "PILIH",
    title: "Pilih konsep logomu.",
    description:
      "Brandify AI membuat empat arah logo berbeda menggunakan Gemini. Setiap logo adalah desain nyata — bukan template. Pilih yang cocok, atau buat ulang konsep mana saja sampai terasa pas.",
    example: {
      label: "Kamu dapat",
      content: "4 konsep logo unik hasil AI · Buat ulang konsep apa saja · Unduh favoritmu",
    },
    color: "from-blue-950/20 to-transparent",
    accent: "border-blue-900/30",
  },
  {
    number: "03",
    label: "BRANDIFY",
    title: "Lihat logomu di mana saja.",
    description:
      "Pilih logo dan buka Mockup Studio. Pilih produk apa saja, sesuaikan warna, ukuran, dan posisi, lalu hasilkan mockup produk bermerek yang fotorealistis — seketika.",
    example: {
      label: "Tersedia di",
      content: "Gelas · Botol · Kemasan · Kantong Kertas · Kaos · Hoodie · Topi · Papan Toko · Kartu Nama · dan lainnya",
    },
    color: "from-purple-950/20 to-transparent",
    accent: "border-purple-900/30",
  },
  {
    number: "04",
    label: "EKSPOR",
    title: "Unduh dan bagikan.",
    description:
      "Unduh logo dan sejumlah mockup produk bermerek. Gunakan untuk memvalidasi ide, pitching ke klien, atau briefing ke produsen — sebelum keluar biaya sepeser pun.",
    example: {
      label: "Output",
      content: "Logo PNG · Mockup produk PNG · Brand Pack lengkap (6 produk sekaligus)",
    },
    color: "from-green-950/20 to-transparent",
    accent: "border-green-900/30",
  },
];

const FADE_UP = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen px-4 py-12 lg:px-8 lg:py-16 max-w-3xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <p className="text-xs text-gold font-medium tracking-widest uppercase mb-4">
          Prosesnya
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-text-primary tracking-tight leading-tight mb-5">
          Dari Ide ke Brand.
        </h1>
        <p className="text-text-secondary text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
          Empat langkah dari kanvas kosong ke identitas visual lengkap — lengkap dengan
          mockup produk yang realistis.
        </p>
      </motion.div>

      {/* Steps */}
      <div className="space-y-4">
        {STEPS.map((step, i) => (
          <React.Fragment key={step.number}>
            <motion.div
              custom={i}
              variants={FADE_UP}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className={`relative rounded-2xl border ${step.accent} bg-bg-card overflow-hidden`}
            >
              {/* Gradient wash */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${step.color} pointer-events-none`}
              />

              <div className="relative p-6 sm:p-8">
                <div className="flex items-start gap-5 sm:gap-7">
                  {/* Step number */}
                  <div className="shrink-0 flex flex-col items-center gap-1.5">
                    <span className="text-3xl sm:text-4xl font-bold text-border leading-none select-none">
                      {step.number}
                    </span>
                    <span className="text-[10px] font-bold tracking-widest text-gold uppercase">
                      {step.label}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 space-y-4">
                    <div>
                      <h2 className="text-lg sm:text-xl font-semibold text-text-primary mb-2 leading-tight">
                        {step.title}
                      </h2>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Example callout */}
                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-bg-elevated border border-border">
                      <span className="text-[10px] font-bold text-gold uppercase tracking-wider shrink-0 mt-0.5">
                        {step.example.label}
                      </span>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {step.example.content}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Arrow between steps */}
            {i < STEPS.length - 1 && (
              <motion.div
                custom={i + 0.5}
                variants={FADE_UP}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex justify-center py-1"
              >
                <ArrowDown className="w-5 h-5 text-border" />
              </motion.div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Closing statement */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-16 text-center space-y-6"
      >
        {/* Quote line */}
        <div className="relative py-8 px-6">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-8 bg-gradient-to-b from-border to-transparent" />
          <blockquote className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl mx-auto italic">
            &ldquo;Lihat brandmu sebelum memproduksi, mencetak, mengemas, atau meluncurkan apa pun.&rdquo;
          </blockquote>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-8 bg-gradient-to-t from-border to-transparent" />
        </div>

        {/* CTA */}
        <div className="pt-4 space-y-3">
          <Link
            href="/create"
            className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-gold text-bg-primary text-sm font-semibold hover:bg-gold-light active:scale-[0.98] transition-all duration-150 shadow-lg shadow-gold/10"
          >
            <Sparkles className="w-4 h-4" />
            Buat Brand Saya
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <p className="text-xs text-text-muted">
            Bawa API Key Gemini-mu · Tanpa daftar akun
          </p>
        </div>
      </motion.div>

      {/* FAQ strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-16 pt-10 border-t border-border grid sm:grid-cols-3 gap-6"
      >
        {[
          {
            q: "Apakah perlu daftar akun?",
            a: "Tidak perlu akun. Cukup hubungkan API Key Gemini-mu dan langsung mulai membuat.",
          },
          {
            q: "Apa itu Gemini API Key?",
            a: "Key gratis dari Google AI Studio yang memungkinkan Brandify AI menghasilkan gambar menggunakan kuotamu sendiri.",
          },
          {
            q: "Apakah data logo saya disimpan?",
            a: "Semuanya tersimpan di browser-mu. Tidak ada logo, mockup, atau API key yang pernah dikirim ke server kami.",
          },
        ].map((faq) => (
          <div key={faq.q} className="space-y-2">
            <h3 className="text-xs font-semibold text-text-primary">{faq.q}</h3>
            <p className="text-xs text-text-secondary leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
