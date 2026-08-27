"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Image, HelpCircle, Menu, X, Key, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/lib/context/app-context";
import { GeminiStatusBadge } from "@/components/ui/badge";

const NAV_ITEMS = [
  { href: "/create", label: "Buat", icon: Sparkles },
  { href: "/mockup-studio", label: "Mockup Studio", icon: Image },
  { href: "/how-it-works", label: "Cara Kerja", icon: HelpCircle },
];

export function Navigation() {
  const pathname = usePathname();
  const { isKeyValid, maskedKey, openKeyModal, clearKey } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 min-h-screen bg-bg-secondary border-r border-border fixed left-0 top-0 z-40">
        {/* Logo */}
        <div className="px-6 py-6 border-b border-border">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
              <span className="text-gold text-xs font-bold">B</span>
            </div>
            <span className="font-semibold text-text-primary tracking-tight">Brandify AI</span>
          </Link>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Main navigation">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
                  active
                    ? "bg-gold/10 text-gold border border-gold/15"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
                )}
                aria-current={active ? "page" : undefined}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* API Key Status */}
        <div className="px-4 py-4 border-t border-border space-y-3">
          <GeminiStatusBadge connected={isKeyValid} />

          {isKeyValid && maskedKey && (
            <p className="text-xs text-text-secondary font-mono truncate px-0.5">{maskedKey}</p>
          )}

          <div className="flex flex-col gap-1.5">
            <button
              onClick={openKeyModal}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors w-full"
            >
              <Key className="w-3.5 h-3.5" />
              {isKeyValid ? "Ganti API Key" : "Hubungkan API Key"}
            </button>
            {isKeyValid && (
              <button
                onClick={clearKey}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-text-secondary hover:text-red-400 hover:bg-red-950/20 transition-colors w-full"
              >
                <LogOut className="w-3.5 h-3.5" />
                Hapus API Key
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-bg-secondary/95 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between px-4 h-14">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center">
              <span className="text-gold text-xs font-bold">B</span>
            </div>
            <span className="font-semibold text-text-primary text-sm tracking-tight">Brandify AI</span>
          </Link>

          <div className="flex items-center gap-2">
            <GeminiStatusBadge connected={isKeyValid} />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-border bg-bg-secondary overflow-hidden"
            >
              <nav className="px-3 py-3 space-y-1">
                {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                  const active = pathname === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                        active
                          ? "bg-gold/10 text-gold border border-gold/15"
                          : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                    </Link>
                  );
                })}
              </nav>
              <div className="px-4 py-3 border-t border-border flex gap-2">
                <button
                  onClick={() => { openKeyModal(); setMobileOpen(false); }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
                >
                  <Key className="w-3.5 h-3.5" />
                  {isKeyValid ? "Ganti Key" : "Hubungkan Key"}
                </button>
                {isKeyValid && (
                  <button
                    onClick={() => { clearKey(); setMobileOpen(false); }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-text-secondary hover:text-red-400 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Hapus
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
