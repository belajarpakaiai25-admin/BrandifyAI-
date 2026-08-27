// ─── API Key ──────────────────────────────────────────────────────────────────
export interface ApiKeyState {
  key: string;
  masked: string;
  validated: boolean;
}

// ─── Logo Generation ──────────────────────────────────────────────────────────
export type LogoStyle =
  | "minimal"
  | "modern"
  | "luxury"
  | "bold"
  | "playful"
  | "vintage"
  | "elegant"
  | "organic";

export type LogoType =
  | "symbol-text"
  | "wordmark"
  | "monogram"
  | "emblem"
  | "mascot";

export type Industry =
  | "food-beverage"
  | "coffee"
  | "fashion"
  | "skincare"
  | "beauty"
  | "technology"
  | "retail"
  | "fitness"
  | "automotive"
  | "education"
  | "creative"
  | "other";

export interface LogoFormData {
  brandName: string;
  description: string;
  industry: Industry;
  style: LogoStyle;
  logoType: LogoType;
  colorPreference: string; // "ai" | hex color string
  primaryColor?: string;
  secondaryColor?: string;
}

export interface LogoConcept {
  id: string;
  imageData: string; // base64
  mimeType: string;
  prompt: string;
  selected: boolean;
}

// ─── Mockup Studio ────────────────────────────────────────────────────────────
export type ProductCategory = "drinkware" | "packaging" | "apparel" | "business";

export type ProductId =
  | "paper-cup"
  | "plastic-cup"
  | "bottle"
  | "can"
  | "product-box"
  | "pouch"
  | "paper-bag"
  | "tshirt"
  | "hoodie"
  | "apron"
  | "cap"
  | "store-sign"
  | "menu-board"
  | "business-card";

export type LogoSize = "small" | "medium" | "large";
export type LogoPosition = "center" | "upper" | "lower" | "front" | "full-wrap";
export type MockupEnvironment =
  | "clean-studio"
  | "lifestyle"
  | "premium"
  | "minimal"
  | "dark-studio"
  | "outdoor";

export interface MockupSettings {
  productId: ProductId;
  productColor: string;
  logoSize: LogoSize;
  logoPosition: LogoPosition;
  environment: MockupEnvironment;
}

export interface MockupResult {
  id: string;
  productId: ProductId;
  imageData: string; // base64
  mimeType: string;
  settings: MockupSettings;
  createdAt: number;
}

// ─── Product Template ─────────────────────────────────────────────────────────
export interface ProductTemplate {
  id: ProductId;
  name: string;
  category: ProductCategory;
  emoji: string;
  defaultAspectRatio: string;
  basePromptInstructions: string;
  supportedMaterials: string[];
  supportedEnvironments: MockupEnvironment[];
  supportedPositions: LogoPosition[];
  defaultColor: string;
  colorOptions: { label: string; value: string }[];
}

// ─── Recent Creations ─────────────────────────────────────────────────────────
export interface RecentCreation {
  id: string;
  brandName: string;
  logoPreviewId: string; // key in IndexedDB
  selectedMockupCategory?: ProductCategory;
  createdAt: number;
}

// ─── Brand Pack ───────────────────────────────────────────────────────────────
export type BrandPackStatus = "pending" | "generating" | "done" | "failed";

export interface BrandPackItem {
  productId: ProductId;
  status: BrandPackStatus;
  imageData?: string;
  mimeType?: string;
  error?: string;
}

// ─── Logo Source ──────────────────────────────────────────────────────────────
export interface LogoSource {
  imageData: string; // base64
  mimeType: string;
  brandName?: string;
  fromUpload: boolean;
}
