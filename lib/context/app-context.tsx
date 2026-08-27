"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { LogoSource } from "@/types";
import { getApiKey, saveApiKey, removeApiKey, hasApiKey, maskApiKey } from "@/lib/storage/api-key";

interface AppContextValue {
  // API Key
  apiKey: string | null;
  maskedKey: string | null;
  isKeyValid: boolean;
  setValidatedKey: (key: string) => void;
  clearKey: () => void;
  showKeyModal: boolean;
  openKeyModal: () => void;
  closeKeyModal: () => void;

  // Active logo (shared between create & mockup studio)
  activeLogo: LogoSource | null;
  setActiveLogo: (logo: LogoSource | null) => void;

  // Active brand name
  activeBrandName: string;
  setActiveBrandName: (name: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [isKeyValid, setIsKeyValid] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [activeLogo, setActiveLogo] = useState<LogoSource | null>(null);
  const [activeBrandName, setActiveBrandName] = useState("");

  // Hydrate from sessionStorage on mount
  useEffect(() => {
    const stored = getApiKey();
    if (stored) {
      setApiKey(stored);
      setIsKeyValid(true);
    } else {
      setShowKeyModal(true);
    }
  }, []);

  const setValidatedKey = useCallback((key: string) => {
    saveApiKey(key);
    setApiKey(key);
    setIsKeyValid(true);
    setShowKeyModal(false);
  }, []);

  const clearKey = useCallback(() => {
    removeApiKey();
    setApiKey(null);
    setIsKeyValid(false);
    setShowKeyModal(true);
  }, []);

  const openKeyModal = useCallback(() => setShowKeyModal(true), []);
  const closeKeyModal = useCallback(() => {
    if (hasApiKey()) setShowKeyModal(false);
  }, []);

  const maskedKey = apiKey ? maskApiKey(apiKey) : null;

  return (
    <AppContext.Provider
      value={{
        apiKey,
        maskedKey,
        isKeyValid,
        setValidatedKey,
        clearKey,
        showKeyModal,
        openKeyModal,
        closeKeyModal,
        activeLogo,
        setActiveLogo,
        activeBrandName,
        setActiveBrandName,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
