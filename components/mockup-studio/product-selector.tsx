"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { MOCKUP_TEMPLATES, PRODUCT_CATEGORIES } from "@/data/mockup-templates";
import type { ProductId } from "@/types";

interface ProductSelectorProps {
  selectedId: ProductId | null;
  onSelect: (id: ProductId) => void;
}

export function ProductSelector({ selectedId, onSelect }: ProductSelectorProps) {
  return (
    <div className="space-y-4">
      {PRODUCT_CATEGORIES.map((cat) => {
        const templates = MOCKUP_TEMPLATES.filter((t) => t.category === cat.id);
        return (
          <div key={cat.id}>
            <p className="text-[11px] font-semibold text-text-secondary tracking-widest uppercase mb-2 px-1">
              {cat.emoji} {cat.label}
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {templates.map((t) => (
                <button
                  key={t.id}
                  onClick={() => onSelect(t.id)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-medium transition-all duration-150 text-left",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
                    selectedId === t.id
                      ? "border-gold/60 bg-gold/10 text-text-primary"
                      : "border-border bg-bg-card text-text-secondary hover:border-border-light hover:bg-bg-elevated hover:text-text-primary"
                  )}
                  aria-pressed={selectedId === t.id}
                >
                  <span className="text-base leading-none shrink-0">{t.emoji}</span>
                  <span className="leading-tight">{t.name}</span>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
