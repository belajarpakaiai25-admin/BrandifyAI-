import type { ProductTemplate } from "@/types";

export const MOCKUP_TEMPLATES: ProductTemplate[] = [
  // ─── DRINKWARE ──────────────────────────────────────────────────────────────
  {
    id: "paper-cup",
    name: "Gelas Kertas",
    category: "drinkware",
    emoji: "☕",
    defaultAspectRatio: "4/5",
    basePromptInstructions:
      "A premium paper coffee cup with a lid, standing upright on a flat surface. The logo is printed cleanly on the cup's front-facing surface using high-quality flexographic printing. The print follows the subtle curvature of the cup. Realistic paper texture visible.",
    supportedMaterials: ["paper", "coated paper"],
    supportedEnvironments: ["clean-studio", "lifestyle", "premium", "minimal", "dark-studio"],
    supportedPositions: ["center", "upper", "lower"],
    defaultColor: "#FFFFFF",
    colorOptions: [
      { label: "White", value: "#FFFFFF" },
      { label: "Kraft Brown", value: "#C4A882" },
      { label: "Black", value: "#1A1A1A" },
      { label: "Cream", value: "#F5F0E8" },
      { label: "Forest Green", value: "#2D5016" },
      { label: "Navy", value: "#1B2A4A" },
    ],
  },
  {
    id: "plastic-cup",
    name: "Gelas Plastik",
    category: "drinkware",
    emoji: "🥤",
    defaultAspectRatio: "4/5",
    basePromptInstructions:
      "A transparent or frosted plastic cold-drink cup with a domed lid and straw, placed on a clean surface. The logo appears as a printed label or direct print on the cup's surface. The plastic material shows subtle light reflections and translucency.",
    supportedMaterials: ["clear plastic", "frosted plastic"],
    supportedEnvironments: ["clean-studio", "lifestyle", "premium", "minimal"],
    supportedPositions: ["center", "front"],
    defaultColor: "#E8F4FD",
    colorOptions: [
      { label: "Clear", value: "#E8F4FD" },
      { label: "Frosted White", value: "#F0F0F0" },
      { label: "Black", value: "#1A1A1A" },
      { label: "Tinted Amber", value: "#D4A843" },
    ],
  },
  {
    id: "bottle",
    name: "Botol",
    category: "drinkware",
    emoji: "🍶",
    defaultAspectRatio: "3/5",
    basePromptInstructions:
      "A sleek product bottle standing upright with a premium label applied to its center body. The label shows the logo prominently. Bottle reflects ambient light. The overall presentation looks like a high-end beverage or lifestyle product.",
    supportedMaterials: ["glass", "plastic", "aluminum"],
    supportedEnvironments: ["clean-studio", "lifestyle", "premium", "minimal", "dark-studio"],
    supportedPositions: ["center", "front", "full-wrap"],
    defaultColor: "#2D2D2D",
    colorOptions: [
      { label: "Dark Glass", value: "#2D2D2D" },
      { label: "Clear Glass", value: "#D4E8F0" },
      { label: "White", value: "#F5F5F5" },
      { label: "Black Matte", value: "#111111" },
      { label: "Amber Glass", value: "#8B6914" },
      { label: "Forest Green", value: "#1E3A1E" },
    ],
  },
  {
    id: "can",
    name: "Kaleng",
    category: "drinkware",
    emoji: "🥫",
    defaultAspectRatio: "4/5",
    basePromptInstructions:
      "A cylindrical aluminum beverage can standing on a flat surface. The logo wraps around the can's body as a full-color printed design. The aluminum surface shows realistic metallic sheen and subtle reflection. The design looks like a premium packaged product.",
    supportedMaterials: ["aluminum"],
    supportedEnvironments: ["clean-studio", "lifestyle", "premium", "dark-studio"],
    supportedPositions: ["center", "front", "full-wrap"],
    defaultColor: "#C0C0C0",
    colorOptions: [
      { label: "Silver", value: "#C0C0C0" },
      { label: "Black", value: "#1A1A1A" },
      { label: "White", value: "#F5F5F5" },
      { label: "Gold", value: "#C9A96E" },
      { label: "Matte Black", value: "#0D0D0D" },
    ],
  },

  // ─── PACKAGING ──────────────────────────────────────────────────────────────
  {
    id: "product-box",
    name: "Kotak Produk",
    category: "packaging",
    emoji: "📦",
    defaultAspectRatio: "4/3",
    basePromptInstructions:
      "A premium rigid product packaging box shown in a three-quarter angle view, revealing the front and top faces. The logo is printed cleanly on the largest face. The box uses high-quality matte or gloss finish. The overall appearance communicates premium retail packaging.",
    supportedMaterials: ["cardboard", "rigid box", "kraft"],
    supportedEnvironments: ["clean-studio", "lifestyle", "premium", "minimal", "dark-studio"],
    supportedPositions: ["center", "front"],
    defaultColor: "#F5F0E8",
    colorOptions: [
      { label: "Cream", value: "#F5F0E8" },
      { label: "White", value: "#FFFFFF" },
      { label: "Black", value: "#111111" },
      { label: "Kraft Brown", value: "#C4A882" },
      { label: "Navy", value: "#1B2A4A" },
      { label: "Forest Green", value: "#1E3A1E" },
    ],
  },
  {
    id: "pouch",
    name: "Pouch",
    category: "packaging",
    emoji: "🫙",
    defaultAspectRatio: "3/4",
    basePromptInstructions:
      "A stand-up flexible pouch with a zipper seal, standing upright. The logo and branding appear on the front panel as a printed label or direct surface print. The pouch material shows realistic foil or matte finish. Used for premium food, coffee, or supplement packaging.",
    supportedMaterials: ["foil", "matte film", "kraft film"],
    supportedEnvironments: ["clean-studio", "lifestyle", "premium", "minimal"],
    supportedPositions: ["center", "front"],
    defaultColor: "#2D2D2D",
    colorOptions: [
      { label: "Matte Black", value: "#111111" },
      { label: "Silver Foil", value: "#C0C0C0" },
      { label: "Kraft", value: "#C4A882" },
      { label: "White Matte", value: "#F5F5F5" },
      { label: "Gold Foil", value: "#C9A96E" },
    ],
  },
  {
    id: "paper-bag",
    name: "Kantong Kertas",
    category: "packaging",
    emoji: "🛍️",
    defaultAspectRatio: "3/4",
    basePromptInstructions:
      "A premium paper shopping bag with rope handles, standing upright. The logo is printed on the front face of the bag. The bag has a slight natural paper texture. The overall presentation looks like a luxury retail brand carrier bag.",
    supportedMaterials: ["paper", "kraft paper", "coated paper"],
    supportedEnvironments: ["clean-studio", "lifestyle", "premium", "minimal", "outdoor"],
    supportedPositions: ["center", "front"],
    defaultColor: "#F5F0E8",
    colorOptions: [
      { label: "White", value: "#FFFFFF" },
      { label: "Kraft", value: "#C4A882" },
      { label: "Black", value: "#111111" },
      { label: "Cream", value: "#F5F0E8" },
      { label: "Navy", value: "#1B2A4A" },
    ],
  },

  // ─── APPAREL ────────────────────────────────────────────────────────────────
  {
    id: "tshirt",
    name: "Kaos",
    category: "apparel",
    emoji: "👕",
    defaultAspectRatio: "4/5",
    basePromptInstructions:
      "A folded or flat-lay premium cotton t-shirt photographed from above or slightly angled. The logo appears as a screen-printed design on the chest area. The fabric shows natural texture and subtle folds. The presentation looks like a quality streetwear or lifestyle brand product.",
    supportedMaterials: ["cotton", "premium cotton"],
    supportedEnvironments: ["clean-studio", "lifestyle", "minimal"],
    supportedPositions: ["center", "upper"],
    defaultColor: "#F5F5F5",
    colorOptions: [
      { label: "White", value: "#F5F5F5" },
      { label: "Black", value: "#111111" },
      { label: "Cream", value: "#F5F0E8" },
      { label: "Charcoal", value: "#3A3A3A" },
      { label: "Navy", value: "#1B2A4A" },
      { label: "Forest", value: "#1E3A1E" },
      { label: "Stone", value: "#8E8880" },
    ],
  },
  {
    id: "hoodie",
    name: "Hoodie",
    category: "apparel",
    emoji: "🧥",
    defaultAspectRatio: "4/5",
    basePromptInstructions:
      "A premium heavyweight pullover hoodie laid flat or hanging, photographed cleanly. The logo is embroidered or screen-printed on the chest. The fleece fabric texture is visible. The overall look is clean, minimal, and premium.",
    supportedMaterials: ["fleece", "premium cotton-fleece"],
    supportedEnvironments: ["clean-studio", "lifestyle", "minimal"],
    supportedPositions: ["center", "upper"],
    defaultColor: "#3A3A3A",
    colorOptions: [
      { label: "Charcoal", value: "#3A3A3A" },
      { label: "Black", value: "#111111" },
      { label: "White", value: "#F5F5F5" },
      { label: "Cream", value: "#F5F0E8" },
      { label: "Navy", value: "#1B2A4A" },
      { label: "Stone", value: "#8E8880" },
    ],
  },
  {
    id: "apron",
    name: "Apron",
    category: "apparel",
    emoji: "👨‍🍳",
    defaultAspectRatio: "3/4",
    basePromptInstructions:
      "A premium canvas or denim apron hanging or laid flat, shown cleanly. The logo is embroidered or screen-printed on the chest bib area. The fabric texture communicates quality workwear for a professional setting such as a café or restaurant.",
    supportedMaterials: ["canvas", "denim", "cotton"],
    supportedEnvironments: ["clean-studio", "lifestyle"],
    supportedPositions: ["center", "upper"],
    defaultColor: "#4A3728",
    colorOptions: [
      { label: "Brown Canvas", value: "#4A3728" },
      { label: "Black", value: "#111111" },
      { label: "Navy Denim", value: "#1B2A4A" },
      { label: "Natural", value: "#C4A882" },
      { label: "Slate Grey", value: "#4A4A4A" },
    ],
  },
  {
    id: "cap",
    name: "Topi",
    category: "apparel",
    emoji: "🧢",
    defaultAspectRatio: "4/3",
    basePromptInstructions:
      "A structured 6-panel baseball cap or snapback, photographed at a slight three-quarter angle. The logo is embroidered on the front panel. The cap sits on a clean surface or head form. The stitching of the embroidery is realistically visible.",
    supportedMaterials: ["cotton twill", "wool blend"],
    supportedEnvironments: ["clean-studio", "lifestyle", "minimal"],
    supportedPositions: ["center", "front"],
    defaultColor: "#111111",
    colorOptions: [
      { label: "Black", value: "#111111" },
      { label: "White", value: "#F5F5F5" },
      { label: "Charcoal", value: "#3A3A3A" },
      { label: "Navy", value: "#1B2A4A" },
      { label: "Cream", value: "#F5F0E8" },
      { label: "Tan", value: "#C4A882" },
    ],
  },

  // ─── BUSINESS ───────────────────────────────────────────────────────────────
  {
    id: "store-sign",
    name: "Papan Toko",
    category: "business",
    emoji: "🏪",
    defaultAspectRatio: "16/9",
    basePromptInstructions:
      "A premium storefront or retail signage installation. The logo is displayed prominently as illuminated channel letters, a backlit lightbox, or dimensional acrylic lettering mounted on a clean architectural facade. The setting looks like a high-end retail or café storefront.",
    supportedMaterials: ["illuminated", "acrylic", "metal"],
    supportedEnvironments: ["outdoor", "lifestyle", "premium"],
    supportedPositions: ["center"],
    defaultColor: "#1A1A1A",
    colorOptions: [
      { label: "Dark Facade", value: "#1A1A1A" },
      { label: "White Facade", value: "#F5F5F5" },
      { label: "Brick", value: "#8B4513" },
      { label: "Concrete", value: "#6E6E6E" },
      { label: "Wood", value: "#5C3D1E" },
    ],
  },
  {
    id: "menu-board",
    name: "Menu Board",
    category: "business",
    emoji: "📋",
    defaultAspectRatio: "3/4",
    basePromptInstructions:
      "A premium café or restaurant menu board — either a framed chalkboard, backlit digital display, or printed menu panel. The brand logo appears at the top of the menu board. The overall design looks like a polished food & beverage or retail establishment.",
    supportedMaterials: ["chalkboard", "printed", "digital"],
    supportedEnvironments: ["lifestyle", "premium", "minimal"],
    supportedPositions: ["upper", "center"],
    defaultColor: "#1A1A1A",
    colorOptions: [
      { label: "Black", value: "#1A1A1A" },
      { label: "Dark Wood", value: "#3A2010" },
      { label: "White", value: "#F5F5F5" },
      { label: "Slate", value: "#3A3A4A" },
    ],
  },
  {
    id: "business-card",
    name: "Kartu Nama",
    category: "business",
    emoji: "💳",
    defaultAspectRatio: "16/9",
    basePromptInstructions:
      "A premium business card photographed at a slight angle on a clean surface, possibly with a second card overlapping slightly. The logo appears prominently on the front face. The card stock looks thick and premium — matte, gloss, or soft-touch finish. The overall aesthetic is minimal and luxurious.",
    supportedMaterials: ["matte card", "gloss card", "soft-touch", "metal"],
    supportedEnvironments: ["clean-studio", "premium", "minimal", "dark-studio"],
    supportedPositions: ["center", "front"],
    defaultColor: "#111111",
    colorOptions: [
      { label: "Black", value: "#111111" },
      { label: "White", value: "#FFFFFF" },
      { label: "Cream", value: "#F5F0E8" },
      { label: "Navy", value: "#1B2A4A" },
      { label: "Gold", value: "#C9A96E" },
    ],
  },
];

export const PRODUCT_CATEGORIES = [
  { id: "drinkware", label: "Minuman", emoji: "☕" },
  { id: "packaging", label: "Kemasan", emoji: "📦" },
  { id: "apparel", label: "Pakaian", emoji: "👕" },
  { id: "business", label: "Bisnis", emoji: "🏪" },
] as const;

export function getTemplateById(id: string): ProductTemplate | undefined {
  return MOCKUP_TEMPLATES.find((t) => t.id === id);
}

export function getTemplatesByCategory(category: string): ProductTemplate[] {
  return MOCKUP_TEMPLATES.filter((t) => t.category === category);
}

export const BRAND_PACK_PRODUCTS: string[] = [
  "paper-cup",
  "bottle",
  "product-box",
  "paper-bag",
  "tshirt",
  "store-sign",
];
