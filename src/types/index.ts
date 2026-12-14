export interface Collab {
  id: string;
  artist: string;
  track: string;
  year?: number;
  role: string;
  accent: [string, string];
  /** Official cover art (e.g. a Deezer CDN URL) — falls back to the accent gradient when absent. */
  coverUrl?: string;
  /**
   * Deezer track id. Lets WaveformPlayer fetch a fresh 30s preview link
   * on click via the deezer-preview Netlify function (Deezer's own preview
   * URLs are signed and expire in minutes, so they're never stored).
   */
  deezerTrackId?: number;
  geniusUrl?: string;
  audioUrl?: string;
  verified: boolean;
}

export interface GalleryImage {
  id: string;
  caption: string;
  gradient: [string, string];
}
