/** TypeScript Data Modeling - Kriteria 1: type untuk data menu */

export type MenuSize = "small" | "medium" | "large";
export type MenuLabel = "vegan" | "gluten_free" | "halal" | "low_cal";
export type MenuKategori = "makanan" | "minuman";

export interface Menu {
  id: number;
  nama: string;
  deskripsi: string;
  harga: number;
  size: MenuSize;
  label: MenuLabel;
  kategori: MenuKategori;
}

export interface MenuPayload {
  nama: string;
  deskripsi: string;
  harga: number;
  size: MenuSize;
  label: MenuLabel;
  kategori: MenuKategori;
}

export const SIZE_OPTIONS: MenuSize[] = ["small", "medium", "large"];
export const LABEL_OPTIONS: MenuLabel[] = ["vegan", "gluten_free", "halal", "low_cal"];
export const KATEGORI_OPTIONS: MenuKategori[] = ["makanan", "minuman"];
