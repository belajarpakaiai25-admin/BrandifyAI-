"use client";

/**
 * Lazy-loaded wrapper for the Three.js hero scene.
 * Handles dynamic import, loading state, and tab visibility pause.
 */

import React, { useEffect, useState, Suspense } from "react";
import dynamic from "next/dynamic";

const BrandScene = dynamic(
  () => import("./brand-scene").then((mod) => ({ default: mod.BrandScene })),
  {
    ssr: false,
    loading: () => <ScenePlaceholder />,
  }
);

function ScenePlaceholder() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-24 h-24 rounded-full border border-gold/15 flex items-center justify-center animate-pulse">
        <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-gold/30" />
        </div>
      </div>
    </div>
  );
}

interface HeroSceneProps {
  className?: string;
}

export function HeroScene({ className }: HeroSceneProps) {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Pause when tab is hidden
  useEffect(() => {
    const handleVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  if (!mounted) return <ScenePlaceholder />;

  return (
    <div className={className} style={{ opacity: visible ? 1 : 0, transition: "opacity 0.3s" }}>
      <Suspense fallback={<ScenePlaceholder />}>
        <BrandScene className="absolute inset-0" />
      </Suspense>
    </div>
  );
}
