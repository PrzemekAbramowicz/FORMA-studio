import type { PhotoId } from "@/data/photos";

export const categories = ["Mieszkania", "Domy", "Komercyjne"] as const;
export type Category = (typeof categories)[number];

export type GalleryPhoto = {
  photo: PhotoId;
  caption: string;
};

export type Project = {
  slug: string;
  name: string;
  location: string;
  category: Category;
  property: string;
  area: number;
  style: string;
  intro: string;
  concept: string;
  materials: string;
  cover: PhotoId;
  gallery: readonly GalleryPhoto[];
};
