export interface ClothingItem {
  id: string;
  name: string;
  description: string;
  price: number;
  color: string;
  colorHex: string;
  type: "shirt" | "dress" | "jacket" | "pants" | "tshirt" | "undergarment" | "jewelry" | "saree" | "suit";
  material: string;
  frontImage?: string;
  backImage?: string;
}

export const RACK_ITEMS: ClothingItem[] = [
  {
    id: "item-1",
    name: "Linen Overshirt",
    description: "Heavyweight European linen with mother-of-pearl buttons. Cut for a relaxed drape.",
    price: 285,
    color: "Flint",
    colorHex: "#6b6b5a",
    type: "shirt",
    material: "100% Belgian Linen",
  },
  {
    id: "item-2",
    name: "Silk-Crepe Dress",
    description: "Bias-cut silk crepe with hand-rolled hems. Falls to mid-calf. Lined in habotai.",
    price: 595,
    color: "Cognac",
    colorHex: "#8b5a3c",
    type: "dress",
    material: "100% Silk Crepe de Chine",
  },
  {
    id: "item-3",
    name: "Wool Chore Coat",
    description: "Double-faced merino wool. Four patch pockets, horn buttons. Unlined for layering.",
    price: 485,
    color: "Charcoal",
    colorHex: "#363636",
    type: "jacket",
    material: "100% Merino Wool",
  },
  {
    id: "item-4",
    name: "Cotton Twill Trousers",
    description: "Mid-weight cotton twill with a straight leg. Button fly, adjustable waist tabs.",
    price: 225,
    color: "Khaki",
    colorHex: "#c5b598",
    type: "pants",
    material: "100% Organic Cotton Twill",
  },
  {
    id: "item-5",
    name: "Cashmere Turtleneck",
    description: "Grade A Mongolian cashmere. Ribbed cuffs and hem. Tucked or untucked.",
    price: 395,
    color: "Oat",
    colorHex: "#e8dcc8",
    type: "shirt",
    material: "100% Cashmere",
  },
  {
    id: "item-6",
    name: "Chambray Work Shirt",
    description: "Japanese chambray, indigo-dyed. Triple-needle stitching. Ages beautifully.",
    price: 195,
    color: "Indigo",
    colorHex: "#3d4e6b",
    type: "shirt",
    material: "100% Japanese Chambray",
  },
  // Ladies Undergarments
  {
    id: "item-7",
    name: "Silk Bralette",
    description: "Unlined mulberry silk with adjustable silk straps. No wires, no padding — just comfort.",
    price: 98,
    color: "Blush",
    colorHex: "#e8b4b8",
    type: "undergarment",
    material: "100% Mulberry Silk",
  },
  {
    id: "item-8",
    name: "Organic Cotton Briefs",
    description: "High-rise brief in GOTS-certified organic cotton. Seamless edges, natural dye.",
    price: 42,
    color: "Natural",
    colorHex: "#f5efe6",
    type: "undergarment",
    material: "100% Organic Cotton",
  },
  {
    id: "item-9",
    name: "Mesh & Lace Set",
    description: "Delicate recycled mesh with French Leavers lace trim. Bralette and brief, sold together.",
    price: 145,
    color: "Ivory",
    colorHex: "#fffff0",
    type: "undergarment",
    material: "Recycled Nylon Mesh, Cotton Gusset",
  },
  // T-Shirts
  {
    id: "item-10",
    name: "Heavyweight Pocket Tee",
    description: "260gsm ring-spun cotton. Single chest pocket. Garment-dyed for lived-in color.",
    price: 85,
    color: "Slate",
    colorHex: "#5a6b7a",
    type: "tshirt",
    material: "100% Heavyweight Cotton",
  },
  {
    id: "item-11",
    name: "Supima Crew Neck",
    description: "American Supima cotton, compact-spun. Ribbed collar that holds its shape. Pre-shrunk.",
    price: 72,
    color: "White",
    colorHex: "#ffffff",
    type: "tshirt",
    material: "100% Supima Cotton",
  },
  {
    id: "item-12",
    name: "Merino Blend Long-Sleeve",
    description: "Merino/Tencel blend regulates temperature. Raglan sleeves, flatlock seams. No itch.",
    price: 115,
    color: "Charcoal Heather",
    colorHex: "#4a4a4a",
    type: "tshirt",
    material: "70% Merino Wool, 30% Tencel",
  },
  // Artificial Jewelry
  {
    id: "item-13",
    name: "Hammered Gold Cuff",
    description: "Hand-hammered brass with 18k gold vermeil. Slightly adjustable. Substantial weight.",
    price: 165,
    color: "Warm Gold",
    colorHex: "#c9a841",
    type: "jewelry",
    material: "Brass, 18k Gold Vermeil",
  },
  {
    id: "item-14",
    name: "Freshwater Pearl Drop Earrings",
    description: "Baroque freshwater pearls on gold-filled hooks. Each pair unique. 22mm drop.",
    price: 125,
    color: "Pearl / Gold",
    colorHex: "#faf5eb",
    type: "jewelry",
    material: "Freshwater Pearls, Gold-Filled Wire",
  },
  {
    id: "item-15",
    name: "Layered Chain Necklace",
    description: "Three lengths of fine curb chain. Gold-filled with lobster clasp. 16/18/20 inches.",
    price: 185,
    color: "Gold",
    colorHex: "#d4b852",
    type: "jewelry",
    material: "Gold-Filled Brass Chain",
  },
  // Sarees
  {
    id: "item-16",
    name: "Banarasi Silk Saree",
    description: "Handwoven Banarasi silk with gold zari border. Traditional butti work. Includes blouse piece.",
    price: 895,
    color: "Crimson Gold",
    colorHex: "#a52a2a",
    type: "saree",
    material: "Pure Banarasi Silk, Gold Zari",
  },
  {
    id: "item-17",
    name: "Chanderi Tissue Saree",
    description: "Lightweight Chanderi tissue with woven motifs. Scalloped border. Perfect for summer occasions.",
    price: 650,
    color: "Moonlit Silver",
    colorHex: "#c0c0c0",
    type: "saree",
    material: "Chanderi Silk-Cotton Tissue",
  },
  {
    id: "item-18",
    name: "Kanchipuram Silk Saree",
    description: "Classic Kanchipuram with temple border. Contrasting pallu. Heirloom quality weave.",
    price: 1250,
    color: "Peacock Green",
    colorHex: "#006b5b",
    type: "saree",
    material: "Pure Mulberry Silk, Gold Zari",
  },
  // Suits
  {
    id: "item-19",
    name: "Linen-Blend Suit",
    description: "Unstructured jacket, flat-front trousers. Breathable linen-wool blend. Natural shoulder.",
    price: 725,
    color: "Sandstone",
    colorHex: "#c2b280",
    type: "suit",
    material: "55% Linen, 45% Merino Wool",
  },
  {
    id: "item-20",
    name: "Tropical Wool Suit",
    description: "Lightweight 210gsm wool. Half-canvassed construction. Notch lapel, two-button. Year-round wear.",
    price: 895,
    color: "Navy",
    colorHex: "#1b2a4a",
    type: "suit",
    material: "100% Super 120s Wool",
  },
  {
    id: "item-21",
    name: "Velvet Dinner Jacket",
    description: "Midnight cotton velvet. Shawl lapel, single button, besom pockets. Black tie optional.",
    price: 685,
    color: "Midnight",
    colorHex: "#0c0c1d",
    type: "suit",
    material: "100% Cotton Velvet, Silk Lining",
  },
];

export const FEATURES = [
  {
    id: "feature-1",
    title: "Considered Materials",
    description:
      "Every garment is sourced from mills with documented environmental practices. We visit each facility.",
    icon: "material",
  },
  {
    id: "feature-2",
    title: "Made in Small Runs",
    description:
      "Produced in batches of 50–200. No overstock. No waste. Each piece numbered.",
    icon: "batch",
  },
  {
    id: "feature-3",
    title: "Lifetime Repair",
    description:
      "Return any garment for repair at any time. We cover the work; you cover the shipping.",
    icon: "repair",
  },
];

export const RACK_CONFIG = {
  width: 9.5,
  height: 2.0,
  depth: 0.6,
  hangerCount: 21,
  hangerSpacing: 0.43,
  autoRotateSpeed: 0.08,
  colors: {
    frame: 0x3d362e,
    metal: 0x7a7268,
    hanger: 0x564d41,
  },
};