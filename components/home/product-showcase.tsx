"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PRODUCTS = [
  { emoji: "☕", name: "Gelas Kertas", category: "Minuman" },
  { emoji: "🍶", name: "Botol", category: "Minuman" },
  { emoji: "📦", name: "Kotak Produk", category: "Kemasan" },
  { emoji: "🛍️", name: "Kantong Kertas", category: "Kemasan" },
  { emoji: "👕", name: "Kaos", category: "Pakaian" },
  { emoji: "🧥", name: "Hoodie", category: "Pakaian" },
  { emoji: "🏪", name: "Papan Toko", category: "Bisnis" },
  { emoji: "💳", name: "Kartu Nama", category: "Bisnis" },
  { emoji: "🥤", name: "Gelas Plastik", category: "Minuman" },
  { emoji: "🥫", name: "Kaleng", category: "Minuman" },
  { emoji: "🫙", name: "Pouch", category: "Kemasan" },
  { emoji: "🧢", name: "Topi", category: "Pakaian" },
  { emoji: "👨‍🍳", name: "Apron", category: "Pakaian" },
  { emoji: "📋", name: "Menu Board", category: "Bisnis" },
];

export function ProductShowcase() {
  return (
    <section className="px-6 py-20 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs text-gold font-medium tracking-widest uppercase mb-3"
            >
              14 Template Produk
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-2xl sm:text-3xl font-semibold text-text-primary tracking-tight"
            >
              Satu brand bisa ada di mana saja.
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/create"
              className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors"
            >
              Mulai buat <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {PRODUCTS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border bg-bg-card hover:border-gold/20 hover:bg-bg-elevated transition-all duration-150 cursor-default group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-150">
                {p.emoji}
              </span>
              <span className="text-xs text-text-secondary text-center leading-tight">{p.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
