export type Certification = "Or" | "Platine" | "Double Platine" | "Triple Platine" | "Diamant";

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
   * SNEP certification for this exact single, checked against the official
   * database (snepmusique.com/les-certifications) on 2026-12-14. Only set
   * where a direct artist+title match was found there — never guessed.
   */
  certification?: Certification;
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
