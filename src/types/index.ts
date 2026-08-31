export interface PaintColor {
  id: string;
  name: string;
  hex: string;
  rgb: { r: number; g: number; b: number };
}

export interface SavedShade {
  id: string;
  hex: string;
  rgb: { r: number; g: number; b: number };
  color1: string;
  color2: string;
  ratio: number;
  savedAt: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  surface: string;
  brand?: string;
  image: string;
  featured?: boolean;
}

export interface ColorPalette {
  id: string;
  name: string;
  mood: string;
  colors: string[];
  image: string;
  description: string;
}

export interface InspirationCard {
  id: string;
  room: string;
  title: string;
  description: string;
  colors: Array<{ name: string; hex: string }>;
  image: string;
  color1Id?: string;
  color2Id?: string;
}
