import type { Collab } from "@/types";
import { supabase } from "@/lib/supabase";

/**
 * Two sources, merged:
 *
 * 1. A screenshot of the "Chansons populaires" section of
 *    https://genius.com/artists/Naifos, provided directly by the artist
 *    (2026-08-15) — kept for the four tracks below not covered by source 2:
 *    Kaneki, Niro "Tous les jours", Yaro, Béné (FRA). No release year was
 *    visible for these, so `year` is left unset rather than guessed.
 * 2. A fuller, dated discography researched across Deezer/Qobuz/Apple
 *    Music/YouTube composer/producer credits, provided by the artist
 *    (2026-12-12) — used for everything else, including richer co-writer
 *    credit text. That research is itself caveated as non-exhaustive (no
 *    official full discography page exists), so more may surface later.
 *
 * Naifos flagged "Biff pas d'love", "Oublie-moi" and "Grands ensembles" as
 * his top credits — ordered first so they lead the wall.
 */
export const collabs: Collab[] = [
  {
    id: "c-biff",
    artist: "Bouss",
    track: "Biff pas d'love",
    year: 2025,
    role: "Production & composition (avec Neits)",
    accent: ["#ea2630", "#0a0e15"],
    verified: true,
  },
  {
    id: "c-oublie-moi",
    artist: "Emkal",
    track: "Oublie-moi",
    year: 2022,
    role: "Composition (avec Nehzia)",
    accent: ["#7fa0c4", "#0a0e15"],
    verified: true,
  },
  {
    id: "c-grands-ensembles",
    artist: "Ninho",
    track: "Grands ensembles",
    year: 2023,
    role: "Composition (avec Hufel, P2Wider) · album NI",
    accent: ["#b31620", "#0a0e15"],
    verified: true,
  },
  {
    id: "c-oublie-moi-remix",
    artist: "Emkal & Ardian Bujupi",
    track: "Oublie-moi (Remix)",
    year: 2022,
    role: "Composition & production",
    accent: ["#242f40", "#5e7fa3"],
    verified: true,
  },
  {
    id: "c-softo-intro",
    artist: "Softo",
    track: "Intro",
    year: 2023,
    role: "Composition (avec Bankai) · album Instinct",
    accent: ["#5e7fa3", "#1a2433"],
    verified: true,
  },
  {
    id: "c-softo-mortel",
    artist: "Softo",
    track: "Mortel",
    year: 2023,
    role: "Composition (avec Bankai, Nostra) · album Instinct",
    accent: ["#1a2433", "#b31620"],
    verified: true,
  },
  {
    id: "c-softo-million",
    artist: "Softo",
    track: "Million D'euros",
    year: 2023,
    role: "Composition (avec Bankai) · album Instinct",
    accent: ["#5e7fa3", "#242f40"],
    verified: true,
  },
  {
    id: "c-alrima-bobo",
    artist: "Alrima",
    track: "Bobo",
    year: 2024,
    role: "Composition (avec Théo Well, Bate)",
    accent: ["#b31620", "#5e7fa3"],
    verified: true,
  },
  {
    id: "c-yaro-cvagagner",
    artist: "Dr. Yaro & La Folie",
    track: "Ca Va Aller",
    year: 2024,
    role: "Composition (avec Sousa, Fernand, Keto)",
    accent: ["#7fa0c4", "#242f40"],
    verified: true,
  },
  {
    id: "c-fayv-peu-de-temps",
    artist: "FAYV",
    track: "Peu De Temps Après",
    year: 2024,
    role: "Composition · album MONÊRÊS",
    accent: ["#ea2630", "#242f40"],
    verified: true,
  },
  {
    id: "c-fayv-besoin-de-toi",
    artist: "FAYV feat. Jul",
    track: "Besoin De Toi",
    year: 2024,
    role: "Composition · album MONÊRÊS",
    accent: ["#f4efe6", "#6e0f14"],
    verified: true,
  },
  {
    id: "c-fayv-dans-le-noir",
    artist: "FAYV feat. YL",
    track: "Dans Le Noir",
    year: 2024,
    role: "Composition · album MONÊRÊS",
    accent: ["#242f40", "#ea2630"],
    verified: true,
  },
  {
    id: "c-niro-everyday",
    artist: "Niro",
    track: "Everyday",
    year: 2025,
    role: "Composition · album HAYATI",
    accent: ["#b31620", "#1a2433"],
    verified: true,
  },
  {
    id: "c-niro-plus-pareil",
    artist: "Niro feat. Gazo",
    track: "Plus pareil",
    year: 2025,
    role: "Composition · album HAYATI",
    accent: ["#ea2630", "#5e7fa3"],
    verified: true,
  },
  {
    id: "c-houdi-medicament",
    artist: "HOUDI & Anyme023",
    track: "Médicament",
    year: 2026,
    role: "Composition (avec PushK, Giovanni, Loup Millon)",
    accent: ["#5e7fa3", "#ea2630"],
    verified: true,
  },
  {
    id: "c-romsii-papillon",
    artist: "Romsii feat. Moha MMZ",
    track: "Papillon",
    year: 2026,
    role: "Production (avec PushK, Giovanni, Loup Millon)",
    accent: ["#7fa0c4", "#6e0f14"],
    verified: true,
  },
  {
    id: "c-niro-rania",
    artist: "Niro",
    track: "Rania",
    year: 2026,
    role: "Composition (avec Ryuk)",
    accent: ["#b31620", "#7fa0c4"],
    verified: true,
  },
  {
    id: "c-mauvais-etat",
    artist: "Naifos, YZY & Akira",
    track: "Mauvais état",
    year: 2026,
    role: "Artiste · 3 versions (trap, acoustique, afrohouse)",
    accent: ["#ea2630", "#f4efe6"],
    verified: true,
  },
  {
    id: "c-jules-cesar",
    artist: "Kaneki",
    track: "Jules César",
    role: "Production",
    accent: ["#5e7fa3", "#1a2433"],
    verified: true,
  },
  {
    id: "c-tous-les-jours",
    artist: "Niro",
    track: "Tous les jours",
    role: "Production",
    accent: ["#b31620", "#5e7fa3"],
    verified: true,
  },
  {
    id: "c-lundi",
    artist: "Yaro",
    track: "Lundi",
    role: "Production",
    accent: ["#5e7fa3", "#242f40"],
    verified: true,
  },
  {
    id: "c-marbella",
    artist: "Béné (FRA)",
    track: "Marbella",
    role: "Production",
    accent: ["#f4efe6", "#0a0e15"],
    verified: true,
  },
];

interface CollabRow {
  id: string;
  artist: string;
  track: string;
  year: number | null;
  role: string;
  accent: string[];
  genius_url: string | null;
  audio_url: string | null;
  verified: boolean;
}

function rowToCollab(row: CollabRow): Collab {
  return {
    id: row.id,
    artist: row.artist,
    track: row.track,
    year: row.year ?? undefined,
    role: row.role,
    accent: [row.accent[0] ?? "#5e7fa3", row.accent[1] ?? "#0a0e15"],
    geniusUrl: row.genius_url ?? undefined,
    audioUrl: row.audio_url ?? undefined,
    verified: row.verified,
  };
}

export async function getCollabs(): Promise<Collab[]> {
  if (!supabase) return collabs;
  const { data, error } = await supabase
    .from("collabs")
    .select("*")
    .order("year", { ascending: false, nullsFirst: false });
  if (error || !data || data.length === 0) return collabs;
  return (data as CollabRow[]).map(rowToCollab);
}
