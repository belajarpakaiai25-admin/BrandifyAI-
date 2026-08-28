import { GoogleGenAI } from "@google/genai";
import { AI_MODELS } from "./models";
import { buildLogoGenerationPrompt, buildLogoAnalysisPrompt } from "./prompts/logo";
import { buildMockupPrompt } from "./prompts/mockup";
import type { LogoFormData, LogoConcept, MockupSettings, MockupResult, LogoSource } from "@/types";

// ─── Error class ──────────────────────────────────────────────────────────────

export class GeminiError extends Error {
  constructor(
    public readonly code:
      | "invalid-key"
      | "quota-exhausted"
      | "rate-limit"
      | "permission-denied"
      | "network-error"
      | "service-unavailable"
      | "generation-failed"
      | "unsupported-model"
      | "unknown",
    message: string,
    public readonly retryable: boolean = false
  ) {
    super(message);
    this.name = "GeminiError";
  }
}

// ─── Error parser ─────────────────────────────────────────────────────────────

function parseGeminiError(error: unknown): GeminiError {
  const msg = error instanceof Error ? error.message : String(error);
  const lower = msg.toLowerCase();

  if (
    lower.includes("api key not valid") ||
    lower.includes("api_key_invalid") ||
    lower.includes("invalid api key")
  ) {
    return new GeminiError(
      "invalid-key",
      "API Key Gemini ini tidak bisa diautentikasi. Pastikan kamu menyalinnya dengan benar.",
      false
    );
  }
  if (lower.includes("quota") || lower.includes("resource_exhausted") || lower.includes("billing")) {
    return new GeminiError(
      "quota-exhausted",
      "Kuota Gemini API-mu tampaknya sudah habis. Cek penggunaan di Google AI Studio dan coba lagi nanti.",
      false
    );
  }
  if (lower.includes("rate") || lower.includes("too many requests") || lower.includes("429")) {
    return new GeminiError(
      "rate-limit",
      "Gemini sedang menerima terlalu banyak permintaan. Tunggu sebentar dan coba lagi.",
      true
    );
  }
  if (lower.includes("permission") || lower.includes("403") || lower.includes("forbidden")) {
    return new GeminiError(
      "permission-denied",
      "API Key-mu tidak punya izin untuk operasi ini. Pastikan pembuatan gambar diaktifkan di project Google AI Studio-mu.",
      false
    );
  }
  if (lower.includes("503") || lower.includes("unavailable") || lower.includes("overloaded")) {
    return new GeminiError(
      "service-unavailable",
      "Gemini sedang tidak tersedia sementara. Coba lagi dalam beberapa saat.",
      true
    );
  }
  if (lower.includes("model") && (lower.includes("not found") || lower.includes("unsupported"))) {
    return new GeminiError(
      "unsupported-model",
      "Model Gemini yang diminta tidak tersedia. Coba lagi sebentar.",
      true
    );
  }
  if (
    lower.includes("fetch") ||
    lower.includes("network") ||
    lower.includes("econnrefused") ||
    lower.includes("etimedout")
  ) {
    return new GeminiError(
      "network-error",
      "Tidak bisa terhubung ke Gemini. Periksa koneksi internetmu dan coba lagi.",
      true
    );
  }
  if (lower.includes("safety") || lower.includes("blocked") || lower.includes("candidate")) {
    return new GeminiError(
      "generation-failed",
      "Gemini tidak bisa menghasilkan gambar ini — mungkin diblokir oleh filter keamanan. Coba ubah deskripsimu.",
      false
    );
  }

  return new GeminiError(
    "unknown",
    "Ada yang tidak beres. Pekerjaanmu aman — silakan coba lagi.",
    true
  );
}

// ─── Client factory ───────────────────────────────────────────────────────────

function createClient(apiKey: string): GoogleGenAI {
  return new GoogleGenAI({ apiKey });
}

// ─── Validate API Key ─────────────────────────────────────────────────────────

export async function validateApiKey(
  apiKey: string
): Promise<{ valid: boolean; error?: GeminiError }> {
  const trimmedKey = apiKey?.trim() ?? "";
  if (!trimmedKey || (!trimmedKey.startsWith("AIza") && !trimmedKey.startsWith("AQ"))) {
    return {
      valid: false,
      error: new GeminiError(
        "invalid-key",
        "Ini sepertinya bukan API Key Gemini yang valid. Key biasanya diawali dengan 'AIza' atau 'AQ'.",
        false
      ),
    };
  }

  try {
    const client = createClient(apiKey.trim());
    await client.models.list();
    return { valid: true };
  } catch (err) {
    return { valid: false, error: parseGeminiError(err) };
  }
}

// ─── Generate Logo Concepts ───────────────────────────────────────────────────

export async function generateLogoConcepts(
  apiKey: string,
  form: LogoFormData,
  count: number = 4
): Promise<LogoConcept[]> {
  const client = createClient(apiKey);
  const concepts: LogoConcept[] = [];

  for (let i = 0; i < count; i++) {
    try {
      const prompt = buildLogoGenerationPrompt(form, i);
      const response = await client.models.generateContent({
        model: AI_MODELS.imageGeneration,
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: { responseModalities: ["IMAGE", "TEXT"] },
      });

      const parts = response.candidates?.[0]?.content?.parts ?? [];
      for (const part of parts) {
        if (part.inlineData?.data && part.inlineData?.mimeType) {
          concepts.push({
            id: `logo-${Date.now()}-${i}`,
            imageData: part.inlineData.data,
            mimeType: part.inlineData.mimeType,
            prompt,
            selected: false,
          });
          break;
        }
      }
    } catch (err) {
      console.error(`Logo concept ${i + 1} failed:`, err);
      if (i === 0) throw parseGeminiError(err);
    }
  }

  if (concepts.length === 0) {
    throw new GeminiError(
      "generation-failed",
      "Gemini tidak bisa menghasilkan konsep logo. Coba ubah deskripsi brandmu.",
      false
    );
  }

  return concepts;
}

// ─── Regenerate single concept ────────────────────────────────────────────────

export async function regenerateLogoConcept(
  apiKey: string,
  form: LogoFormData,
  variationIndex: number
): Promise<LogoConcept> {
  const client = createClient(apiKey);
  const prompt = buildLogoGenerationPrompt(form, variationIndex + 10);

  try {
    const response = await client.models.generateContent({
      model: AI_MODELS.imageGeneration,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: { responseModalities: ["IMAGE", "TEXT"] },
    });

    const parts = response.candidates?.[0]?.content?.parts ?? [];
    for (const part of parts) {
      if (part.inlineData?.data && part.inlineData?.mimeType) {
        return {
          id: `logo-regen-${Date.now()}-${variationIndex}`,
          imageData: part.inlineData.data,
          mimeType: part.inlineData.mimeType,
          prompt,
          selected: false,
        };
      }
    }
    throw new Error("No image in response");
  } catch (err) {
    throw parseGeminiError(err);
  }
}

// ─── Analyze Logo ─────────────────────────────────────────────────────────────

export async function analyzeLogo(
  apiKey: string,
  logo: LogoSource
): Promise<Record<string, unknown>> {
  const client = createClient(apiKey);
  const prompt = buildLogoAnalysisPrompt();

  try {
    const response = await client.models.generateContent({
      model: AI_MODELS.reasoning,
      contents: [
        {
          role: "user",
          parts: [
            { inlineData: { data: logo.imageData, mimeType: logo.mimeType } },
            { text: prompt },
          ],
        },
      ],
    });

    const text = response.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
    const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.warn("Logo analysis failed (non-fatal):", err);
    return {};
  }
}

// ─── Generate Mockup ──────────────────────────────────────────────────────────

export async function generateMockup(
  apiKey: string,
  logo: LogoSource,
  settings: MockupSettings,
  brandName?: string
): Promise<MockupResult> {
  const client = createClient(apiKey);

  // Analyze the logo first (non-fatal — falls back to no analysis)
  const logoAnalysisData = await analyzeLogo(apiKey, logo);
  const logoAnalysis =
    Object.keys(logoAnalysisData).length > 0
      ? JSON.stringify(logoAnalysisData)
      : undefined;

  const prompt = buildMockupPrompt(settings, brandName ?? logo.brandName, logoAnalysis);

  try {
    const response = await client.models.generateContent({
      model: AI_MODELS.imageGeneration,
      contents: [
        {
          role: "user",
          parts: [
            { inlineData: { data: logo.imageData, mimeType: logo.mimeType } },
            { text: prompt },
          ],
        },
      ],
      config: { responseModalities: ["IMAGE", "TEXT"] },
    });

    const parts = response.candidates?.[0]?.content?.parts ?? [];
    for (const part of parts) {
      if (part.inlineData?.data && part.inlineData?.mimeType) {
        return {
          id: `mockup-${Date.now()}`,
          productId: settings.productId,
          imageData: part.inlineData.data,
          mimeType: part.inlineData.mimeType,
          settings,
          createdAt: Date.now(),
        };
      }
    }
    throw new Error("No image returned in mockup response");
  } catch (err) {
    throw parseGeminiError(err);
  }
}

// ─── Generate Brand Pack item ─────────────────────────────────────────────────

export async function generateBrandPackItem(
  apiKey: string,
  logo: LogoSource,
  productId: string,
  brandName?: string
): Promise<MockupResult> {
  const DEFAULT_COLORS: Record<string, string> = {
    "paper-cup": "#FFFFFF",
    "plastic-cup": "#E8F4FD",
    bottle: "#2D2D2D",
    can: "#C0C0C0",
    "product-box": "#F5F0E8",
    pouch: "#111111",
    "paper-bag": "#F5F0E8",
    tshirt: "#F5F5F5",
    hoodie: "#3A3A3A",
    apron: "#4A3728",
    cap: "#111111",
    "store-sign": "#1A1A1A",
    "menu-board": "#1A1A1A",
    "business-card": "#111111",
  };

  const settings: MockupSettings = {
    productId: productId as MockupSettings["productId"],
    productColor: DEFAULT_COLORS[productId] ?? "#FFFFFF",
    logoSize: "medium",
    logoPosition: "center",
    environment: "premium",
  };

  return generateMockup(apiKey, logo, settings, brandName);
}
