"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye, EyeOff, ExternalLink, Shield, CheckCircle2,
  AlertCircle, Loader2, ChevronDown, ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/lib/context/app-context";
import { validateApiKey } from "@/lib/ai/gemini";
import type { GeminiError } from "@/lib/ai/gemini";

type ValidationState = "idle" | "connecting" | "success" | "error";

export function ApiKeyModal() {
  const { showKeyModal, setValidatedKey } = useApp();
  const [key, setKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [state, setState] = useState<ValidationState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [tutorialOpen, setTutorialOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when modal opens
  useEffect(() => {
    if (showKeyModal) {
      setTimeout(() => inputRef.current?.focus(), 300);
      // Reset state when reopened
      setState("idle");
      setErrorMsg("");
    }
  }, [showKeyModal]);

  async function handleConnect(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = key.trim();
    if (!trimmed) return;

    setState("connecting");
    setErrorMsg("");

    try {
      const result = await validateApiKey(trimmed);
      if (result.valid) {
        setState("success");
        // Brief success pause then close
        setTimeout(() => {
          setValidatedKey(trimmed);
          setKey("");
          setState("idle");
        }, 900);
      } else {
        setState("error");
        setErrorMsg(result.error?.message || "Could not validate this API key.");
      }
    } catch (err) {
      setState("error");
      const geminiErr = err as GeminiError;
      setErrorMsg(geminiErr?.message || "Something went wrong. Please try again.");
    }
  }

  const buttonLabel = {
    idle: "Hubungkan & Lanjutkan",
    connecting: "Menghubungkan...",
    success: "Gemini Terhubung",
    error: "Coba Lagi",
  }[state];

  const isConnecting = state === "connecting";
  const isSuccess = state === "success";

  return (
    <AnimatePresence>
      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          {/* Blurred backdrop — dashboard visible behind */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md bg-bg-secondary border border-border rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Gold top accent line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

            <div className="px-8 py-8">
              {/* Header */}
              <div className="mb-7">
                {/* Brand mark */}
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center">
                    <span className="text-gold font-bold text-sm">B</span>
                  </div>
                  <span className="text-text-secondary text-sm font-medium">Brandify AI</span>
                </div>

                <h2 id="modal-title" className="text-xl font-semibold text-text-primary tracking-tight mb-2">
                  API Key Gemini Diperlukan
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Hubungkan API Key Gemini-mu untuk mulai membuat dengan Brandify AI.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleConnect} className="space-y-4">
                {/* Key Input */}
                <div className="space-y-1.5">
                  <label htmlFor="api-key-input" className="text-sm font-medium text-text-primary">
                    API Key Gemini-mu
                  </label>
                  <div className="relative">
                    <input
                      ref={inputRef}
                      id="api-key-input"
                      type={showKey ? "text" : "password"}
                      value={key}
                      onChange={(e) => {
                        setKey(e.target.value);
                        if (state === "error") setState("idle");
                      }}
                      placeholder="AIzaSy........................"
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck={false}
                      className={cn(
                        "w-full h-12 bg-bg-card border rounded-xl px-4 pr-12 text-sm font-mono text-text-primary placeholder-text-muted",
                        "transition-all duration-150",
                        "focus:outline-none focus:ring-2",
                        state === "error"
                          ? "border-red-500/50 focus:ring-red-500/20 focus:border-red-500/50"
                          : state === "success"
                          ? "border-green-500/50 focus:ring-green-500/20"
                          : "border-border hover:border-border-light focus:ring-gold/30 focus:border-gold/50"
                      )}
                      disabled={isConnecting || isSuccess}
                      aria-describedby={state === "error" ? "key-error" : undefined}
                    />
                    <button
                      type="button"
                      onClick={() => setShowKey(!showKey)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
                      aria-label={showKey ? "Sembunyikan API key" : "Tampilkan API key"}
                      tabIndex={-1}
                    >
                      {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Error message */}
                  <AnimatePresence mode="wait">
                    {state === "error" && errorMsg && (
                      <motion.div
                        id="key-error"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-start gap-2 mt-2 p-3 rounded-lg bg-red-950/20 border border-red-900/30"
                        role="alert"
                      >
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <p className="text-xs text-red-300 leading-relaxed">{errorMsg}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Connect button */}
                <button
                  type="submit"
                  disabled={!key.trim() || isConnecting || isSuccess}
                  className={cn(
                    "w-full h-12 rounded-xl text-sm font-semibold transition-all duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
                    "disabled:pointer-events-none disabled:opacity-50",
                    "flex items-center justify-center gap-2.5",
                    isSuccess
                      ? "bg-green-800/40 text-green-300 border border-green-700/40"
                      : "bg-gold text-bg-primary hover:bg-gold-light active:scale-[0.98]"
                  )}
                >
                  {isConnecting && (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  )}
                  {isSuccess && (
                    <CheckCircle2 className="w-4 h-4 text-green-300" />
                  )}
                  {!isConnecting && !isSuccess && (
                    <ArrowRight className="w-4 h-4" />
                  )}
                  {buttonLabel}
                </button>
              </form>

              {/* Get API Key link */}
              <div className="mt-4 text-center">
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-gold hover:text-gold-light transition-colors"
                >
                  Dapatkan API Key Gemini
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Divider */}
              <div className="my-5 border-t border-border" />

              {/* Tutorial Accordion */}
              <div className="border border-border rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setTutorialOpen(!tutorialOpen)}
                  className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
                  aria-expanded={tutorialOpen}
                >
                  <span>Bagaimana cara mendapatkan API Key Gemini?</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      tutorialOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {tutorialOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="px-4 pb-5 pt-3 border-t border-border bg-bg-card space-y-3">
                        <ol className="space-y-2.5">
                          {[
                            "Buka Google AI Studio di aistudio.google.com",
                            "Masuk dengan akun Google-mu.",
                            "Buka halaman API Keys dari sidebar kiri.",
                            <>Klik <strong className="text-text-primary">Buat API Key</strong>.</>,
                            "Pilih atau buat Google Cloud project jika diminta.",
                            "Salin API Key Gemini yang dihasilkan.",
                            "Kembali ke Brandify AI.",
                            "Tempel key-mu ke kolom di atas.",
                            <>Klik <strong className="text-text-primary">Hubungkan & Lanjutkan</strong>.</>,
                          ].map((step, i) => (
                            <li key={i} className="flex items-start gap-3 text-xs text-text-secondary leading-relaxed">
                              <span className="w-5 h-5 rounded-full bg-bg-elevated border border-border flex items-center justify-center text-[10px] text-gold font-semibold shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>

                        <a
                          href="https://aistudio.google.com/app/apikey"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-gold hover:text-gold-light transition-colors mt-1"
                        >
                          Buka Google AI Studio <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Security note */}
              <div className="mt-5 flex items-start gap-3 p-3.5 rounded-xl bg-bg-card border border-border">
                <Shield className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-text-primary">Key-mu tetap milikmu.</p>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Brandify AI tidak menyimpan API Key Gemini-mu di database. Key hanya ada di sesi browser-mu dan hilang saat kamu menutup tab.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
