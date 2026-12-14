export interface Collab {
  id: string;
  artist: string;
  track: string;
  year?: number;
  role: string;
  accent: [string, string];
  /** Official cover art (e.g. a Deezer CDN URL) — falls back to the accent gradient when absent. */
  coverUrl?: string;
  geniusUrl?: string;
  audioUrl?: string;
  verified: boolean;
}

export interface GalleryImage {
  id: string;
  caption: string;
  gradient: [string, string];
}
