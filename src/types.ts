export interface ColorItem {
  name: string;
  hex: string;
  role: "Primary" | "Secondary" | "Accent" | "Background" | "Text" | "Surface" | string;
  psychology: string;
}

export interface PaletteData {
  project_name: string;
  palette_name: string;
  rationale: string;
  colors: ColorItem[];
}

export interface SavedPalette extends PaletteData {
  id: string;
  saved_at: string;
  user_prompt: string;
}
