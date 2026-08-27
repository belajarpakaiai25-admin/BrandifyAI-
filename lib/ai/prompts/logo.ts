import type { LogoFormData } from "@/types";

const INDUSTRY_LABELS: Record<string, string> = {
  "food-beverage": "Food & Beverage",
  coffee: "Coffee",
  fashion: "Fashion",
  skincare: "Skincare & Beauty",
  beauty: "Beauty",
  technology: "Technology",
  retail: "Retail",
  fitness: "Fitness & Wellness",
  automotive: "Automotive",
  education: "Education",
  creative: "Creative & Design",
  other: "General Business",
};

const STYLE_DESCRIPTIONS: Record<string, string> = {
  minimal: "clean lines, generous whitespace, stripped-back simplicity",
  modern: "contemporary geometry, balanced proportions, current design sensibility",
  luxury: "refined elegance, premium materials feel, high-end sophistication",
  bold: "strong contrast, confident weight, impactful visual presence",
  playful: "friendly curves, expressive energy, approachable personality",
  vintage: "nostalgic character, classic typography references, timeless warmth",
  elegant: "graceful curves, refined detail, understated sophistication",
  organic: "natural forms, flowing shapes, earthy authenticity",
};

const TYPE_DESCRIPTIONS: Record<string, string> = {
  "symbol-text": "a distinctive symbol or icon combined with the brand name as a logotype",
  wordmark: "the brand name as a carefully crafted typographic lockup without a separate symbol",
  monogram: "the brand initials arranged as an elegant monogram mark",
  emblem: "the brand name and symbol unified inside a contained emblem or badge shape",
  mascot: "a character or mascot illustration representing the brand personality",
};

export function buildLogoGenerationPrompt(form: LogoFormData, variationIndex: number): string {
  const industry = INDUSTRY_LABELS[form.industry] || form.industry;
  const styleDesc = STYLE_DESCRIPTIONS[form.style] || form.style;
  const typeDesc = TYPE_DESCRIPTIONS[form.logoType] || form.logoType;

  const colorInstruction =
    form.colorPreference === "ai"
      ? "Choose a sophisticated, appropriate color palette that suits the brand perfectly."
      : form.colorPreference === "mono"
      ? "Use a strict monochromatic palette — black, white, and greyscale only. No color whatsoever."
      : `Use the following color palette as the primary brand colors: ${form.colorPreference}${form.primaryColor ? `, primary: ${form.primaryColor}` : ""}${form.secondaryColor ? `, secondary: ${form.secondaryColor}` : ""}.`;

  const variationSeed = [
    "Create a primary logo concept.",
    "Create an alternative design direction — explore a different compositional approach.",
    "Create a third variation — try a distinctly different visual language while keeping brand essence.",
    "Create a fourth concept — this should feel like a bold creative departure from the previous three.",
  ][variationIndex % 4];

  return `You are a world-class brand identity designer creating a professional logo.

BRAND BRIEF:
- Brand Name: ${form.brandName}
- Industry: ${industry}
- Description: ${form.description}
- Logo Style: ${form.style} — ${styleDesc}
- Logo Type: ${typeDesc}
- Colors: ${colorInstruction}

DESIGN TASK:
${variationSeed}

Create a complete, professional logo for "${form.brandName}".

CRITICAL REQUIREMENTS:
1. The brand name "${form.brandName}" must be spelled EXACTLY as written — no changes, no abbreviations, no additions.
2. Typography must be clear, legible, and appropriate for the brand style.
3. The logo should work as a real commercial brand identity.
4. Present the logo on a clean, solid background (white or very light neutral preferred, or dark if that suits the brand).
5. Do not add decorative borders, frames, or photo-realistic backgrounds around the logo.
6. Do not include watermarks, mockup frames, or additional text like "logo design" or "concept".
7. The composition should be centered, balanced, and well-proportioned.
8. Make the logo large enough to fill most of the image area clearly.
9. Style: ${styleDesc}.

OUTPUT: A clean, professional logo presentation — the actual logo on a clean background, ready to be evaluated as a real brand identity concept.`;
}

export function buildLogoAnalysisPrompt(): string {
  return `Analyze this logo image and extract the following information in JSON format:

{
  "brandName": "the brand name exactly as it appears in the logo, or null if not visible",
  "hasSymbol": true or false,
  "symbolDescription": "brief description of the symbol/icon if present",
  "dominantColors": ["hex color 1", "hex color 2"],
  "orientation": "horizontal" | "vertical" | "square",
  "visualStyle": "minimal" | "modern" | "luxury" | "bold" | "playful" | "vintage" | "elegant" | "organic",
  "logoType": "symbol-text" | "wordmark" | "monogram" | "emblem" | "mascot",
  "typographyStyle": "brief description of the typography",
  "proportions": "brief description of the proportions and composition"
}

Respond with ONLY the JSON object, no other text.`;
}
