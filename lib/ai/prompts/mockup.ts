import type { MockupSettings } from "@/types";
import { getTemplateById } from "@/data/mockup-templates";

const ENVIRONMENT_DESCRIPTIONS: Record<string, string> = {
  "clean-studio":
    "a clean white or very light grey studio backdrop with professional product photography lighting and soft shadows",
  lifestyle:
    "a real-world lifestyle setting with natural context — coffee shop counter, retail shelf, or everyday scene",
  premium:
    "a dark moody luxury product photography setting — deep shadows, dramatic accent lighting, premium atmosphere",
  minimal:
    "an ultra-minimal setting — pure white or off-white surface, minimal shadows, editorial product photography",
  "dark-studio":
    "a dark studio background with targeted spot lighting, creating a dramatic high-end commercial product photo",
  outdoor:
    "an outdoor or architectural setting with natural daylight and realistic environmental context",
};

const SIZE_DESCRIPTIONS: Record<string, string> = {
  small: "proportionally small and tasteful — approximately 15-20% of the product surface",
  medium: "a balanced medium size — approximately 25-35% of the product surface",
  large: "prominently large — approximately 40-55% of the product surface",
};

const POSITION_DESCRIPTIONS: Record<string, string> = {
  center: "centered on the main facing surface",
  upper: "positioned in the upper third of the main surface",
  lower: "positioned in the lower third of the main surface",
  front: "on the front-facing surface",
  "full-wrap": "wrapping around the full circumference of the product",
};

export function buildMockupPrompt(
  settings: MockupSettings,
  brandName?: string,
  logoAnalysis?: string
): string {
  const template = getTemplateById(settings.productId);
  if (!template) throw new Error(`Unknown product: ${settings.productId}`);

  const environment = ENVIRONMENT_DESCRIPTIONS[settings.environment] || settings.environment;
  const size = SIZE_DESCRIPTIONS[settings.logoSize] || settings.logoSize;
  const position = POSITION_DESCRIPTIONS[settings.logoPosition] || settings.logoPosition;

  const brandContext = brandName ? `Brand: ${brandName}` : "Brand: [see logo]";
  const logoContext = logoAnalysis
    ? `Logo analysis (use this to ensure perfect logo reproduction):\n${logoAnalysis}`
    : "The provided logo image should be reproduced exactly.";

  return `You are a world-class product visualization artist creating a photorealistic branded product mockup.

PRODUCT: ${template.name}
${brandContext}
${logoContext}

PRODUCT DETAILS:
${template.basePromptInstructions}

COLOR: The product/material color is ${settings.productColor}.

LOGO PLACEMENT:
- Position: ${position}
- Size: ${size}

ENVIRONMENT: Set against ${environment}.

CRITICAL LOGO PRESERVATION RULES — THIS IS THE MOST IMPORTANT PART:
1. The provided logo image is a FIXED, SACRED brand asset. Reproduce it with absolute fidelity.
2. DO NOT modify, simplify, redesign, or reinterpret the logo in any way.
3. DO NOT change the logo text — every letter must be spelled exactly as in the original.
4. DO NOT alter the logo geometry, proportions, symbol shapes, or typographic style.
5. DO NOT add new elements, symbols, or decorative additions to the logo.
6. The logo must appear as if professionally printed, embroidered, embossed, or applied to the product surface.
7. Apply correct perspective distortion matching the product surface angle and curvature.
8. Apply realistic surface interaction — the logo should appear part of the material.
9. Apply correct lighting — the logo should receive the same light and shadow as the product surface beneath it.
10. For curved surfaces (cups, bottles, cans): apply subtle cylindrical distortion to the logo geometry.

TECHNICAL QUALITY:
- Photorealistic rendering quality
- Professional commercial product photography
- Sharp focus on the product
- No visible seams or artifacts around the logo

OUTPUT: A single photorealistic product mockup image showing the branded product.`;
}

export function buildBrandPackPrompt(
  productId: string,
  settings: Omit<MockupSettings, "productId">,
  brandName?: string
): string {
  return buildMockupPrompt(
    { ...settings, productId: productId as MockupSettings["productId"] },
    brandName
  );
}
