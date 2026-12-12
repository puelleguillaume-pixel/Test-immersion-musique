import type { GalleryImage } from "@/types";

/**
 * ⚠️ PLACEHOLDER — gradient tiles stand in for real studio/scène/portrait
 * photography. Drop real images (Supabase Storage or /public) and swap the
 * `PhotoGallery` component to render them instead of the gradient div.
 */
export const gallery: GalleryImage[] = [
  { id: "g1", caption: "Studio — session piano, 3h du matin", gradient: ["#b31620", "#0a0e15"] },
  { id: "g2", caption: "Backstage avant set", gradient: ["#5e7fa3", "#1a2433"] },
  { id: "g3", caption: "Prise de son, touches noires", gradient: ["#ea2630", "#242f40"] },
  { id: "g4", caption: "Portrait — spot froid", gradient: ["#7fa0c4", "#0a0e15"] },
  { id: "g5", caption: "Console, fin de session", gradient: ["#242f40", "#b31620"] },
  { id: "g6", caption: "Scène — lumière rouge", gradient: ["#ea2630", "#5e7fa3"] },
];
