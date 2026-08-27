/**
 * Centralized Gemini model configuration.
 * Change model names here — nowhere else.
 */

export const AI_MODELS = {
  /** Primary image generation model */
  imageGeneration: "gemini-2.0-flash-preview-image-generation",

  /** Lightweight reasoning / analysis model */
  reasoning: "gemini-2.0-flash",

  /** Optional premium model (swap in when available) */
  premiumImage: "gemini-2.0-flash-preview-image-generation",
} as const;

export type AIModelKey = keyof typeof AI_MODELS;
