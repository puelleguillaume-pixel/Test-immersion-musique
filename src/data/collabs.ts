import type { Certification, Collab } from "@/types";
import { supabase } from "@/lib/supabase";

const DEEZER_COVER = (hash: string) =>
  `https://cdn-images.dzcdn.net/images/cover/${hash}/1000x1000-000000-80-0-0.jpg`;

/**
 * Three sources, merged:
 *
 * 1. A screenshot of the "Chansons populaires" section of
 *    https://genius.com/artists/Naifos, provided directly by the artist
 *    (2026-08-15) — kept for the tracks below not covered by source 2:
 *    Kaneki, Yaro, Béné (FRA). No release year was visible for these, so
 *    `year` is left unset rather than guessed. (A fourth track from this
 *    screenshot, listed there as Niro "Tous les jours", turned out to be
 *    the same song as "Niro – Everyday" below, just under its French
 *    working title — merged into that entry on 2026-12-15 rather than
 *    kept as a separate, cover-less duplicate.)
 * 2. A fuller, dated discography researched across Deezer/Qobuz/Apple
 *    Music/YouTube composer/producer credits, provided by the artist
 *    (2026-12-12) — used for everything else, including richer co-writer
 *    credit text. That research is itself caveated as non-exhaustive (no
 *    official full discography page exists), so more may surface later.
 * 3. `coverUrl` values below were looked up per track against Deezer's
 *    public, unauthenticated search API (2026-12-14) and point straight at
 *    Deezer's own cover-art CDN — these are official artwork, hotlinked
 *    rather than copied/rehosted, exactly how any embed/widget references
 *    them. Deezer's *preview audio* URLs are short-lived signed links
 *    (~15 min) and were deliberately NOT hardcoded here for that reason —
 *    only the (stable, unsigned) cover-art URLs are stored.
 *
 * Naifos flagged "Biff pas d'love", "Oublie-moi" and "Grands ensembles" as
 * his top credits — ordered first so they lead the wall.
 *
 * `deezerTrackId` values were looked up the same way as `coverUrl` (2026-12-14)
 * and double-checked against each entry's stored cover hash before being kept.
 * They power the play button's live preview fetch — see WaveformPlayer.tsx.
 *
 * `certification` (2026-12-14) : vérifié titre par titre sur la base officielle
 * du SNEP (snepmusique.com/les-certifications), par artiste et par titre, avec
 * repli sur une recherche par artiste seul pour écarter les faux négatifs liés
 * à l'orthographe/aux accents. Trois titres confirmés ainsi : "Biff pas
 * d'love" (Diamant), "Grands ensembles" (Or), "Jules César" (Or). Un
 * quatrième, "Oublie-moi" (Or), est affiché sur confirmation directe de
 * l'artiste (France + export) — aucune trace n'en a été trouvée dans la base
 * SNEP ni dans les rapports Certifications Export du CNM au moment de la
 * vérification, probablement parce qu'elle n'y est pas encore remontée.
 * Aucun autre titre du mur n'a de certification confirmée à ce jour.
 *
 * 4. Neuf titres supplémentaires (2026-12-15), fournis par l'artiste via deux
 *    liens YouTube ("Milla", "Mon enfer") puis une capture d'écran d'une liste
 *    de crédits compositeur ("Tu sais pas", "Papillon" [Elh Kmer], "Oublie-moi
 *    (Aydas Remix)", "Caméléon", "Autotuné", "Sans remède", "Dans la loc").
 *    Rôle confirmé par l'artiste : composition, pour l'ensemble du lot.
 *    `deezerTrackId`/`coverUrl` cherchés et vérifiés individuellement contre
 *    l'API Deezer, sauf "Dans la loc" (Sasso) : aucune correspondance trouvée
 *    (cohérent avec le statut "non sorti" indiqué sur la capture) — pas de
 *    cover, repli sur le dégradé d'accent comme pour tout titre sans
 *    `coverUrl`. Trois autres titres mentionnés par l'artiste dans la même
 *    conversation ("Boussole", un titre impliquant "Hala Gara"/Nabi/Kichta,
 *    "Courage" de Dmalamusik) n'ont pas pu être identifiés avec confiance et
 *    ont été volontairement laissés de côté sur sa demande plutôt que de
 *    risquer un mauvais crédit.
 * 5. Correction de l'artiste (2026-12-19), sur demande directe : le featuring
 *    sur "Papillon" (Elh Kmer) est "Nakah" — non listé comme contributeur
 *    côté Deezer (fréquent pour un featuring peu médiatisé), mais ajouté sur
 *    la foi de l'artiste lui-même plutôt que de la métadonnée publique. Le
 *    doublon de titre avec l'autre "Papillon" du mur (Romsii feat. Moha MMZ)
 *    a été résolu en retirant ce dernier, sur demande.
 */
export const collabs: Collab[] = [
  {
    id: "c-biff",
    artist: "Bouss",
    track: "Biff pas d'love",
    year: 2025,
    role: "Production & composition (avec Neits)",
    accent: ["#ea2630", "#0a0e15"],
    coverUrl: DEEZER_COVER("a85bdb619412f15341d589f18929b563"),
    deezerTrackId: 3420335871,
    certification: "Diamant",
    verified: true,
  },
  {
    id: "c-oublie-moi",
    artist: "Emkal",
    track: "Oublie-moi",
    year: 2022,
    role: "Composition (avec Nehzia)",
    accent: ["#7fa0c4", "#0a0e15"],
    coverUrl: DEEZER_COVER("c82afe71d51f8220ccd96b53a533f07e"),
    deezerTrackId: 1902670787,
    certification: "Or",
    verified: true,
  },
  {
    id: "c-grands-ensembles",
    artist: "Ninho",
    track: "Grands ensembles",
    year: 2023,
    role: "Composition (avec Hufel, P2Wider) · album NI",
    accent: ["#b31620", "#0a0e15"],
    coverUrl: DEEZER_COVER("7b49d51e89ff07824c8c62043775a2ab"),
    deezerTrackId: 2346119825,
    certification: "Or",
    verified: true,
  },
  {
    id: "c-oublie-moi-remix",
    artist: "Emkal & Ardian Bujupi",
    track: "Oublie-moi (Remix)",
    year: 2022,
    role: "Composition & production",
    accent: ["#242f40", "#5e7fa3"],
    coverUrl: DEEZER_COVER("27bd00409fa928d8c6da6033ef4cd2b8"),
    deezerTrackId: 2006937797,
    verified: true,
  },
  {
    id: "c-oublie-moi-aydas-remix",
    artist: "Emkal",
    track: "Oublie-moi (Aydas Remix)",
    year: 2023,
    role: "Composition",
    accent: ["#1a2433", "#ea2630"],
    coverUrl: DEEZER_COVER("ef87585fd9d20c37c4a9c932f3c3c6ac"),
    deezerTrackId: 2099226877,
    verified: true,
  },
  {
    id: "c-softo-intro",
    artist: "Softo",
    track: "Intro",
    year: 2023,
    role: "Composition (avec Bankai) · album Instinct",
    accent: ["#5e7fa3", "#1a2433"],
    coverUrl: DEEZER_COVER("642996fb9af4747ddb874b54337066f0"),
    deezerTrackId: 2495782901,
    verified: true,
  },
  {
    id: "c-softo-mortel",
    artist: "Softo",
    track: "Mortel",
    year: 2023,
    role: "Composition (avec Bankai, Nostra) · album Instinct",
    accent: ["#1a2433", "#b31620"],
    coverUrl: DEEZER_COVER("642996fb9af4747ddb874b54337066f0"),
    deezerTrackId: 2495782961,
    verified: true,
  },
  {
    id: "c-softo-million",
    artist: "Softo",
    track: "Million D'euros",
    year: 2023,
    role: "Composition (avec Bankai) · album Instinct",
    accent: ["#5e7fa3", "#242f40"],
    coverUrl: DEEZER_COVER("642996fb9af4747ddb874b54337066f0"),
    deezerTrackId: 2495783001,
    verified: true,
  },
  {
    id: "c-softo-tu-sais-pas",
    artist: "Softo",
    track: "Tu sais pas",
    year: 2023,
    role: "Composition",
    accent: ["#242f40", "#7fa0c4"],
    coverUrl: DEEZER_COVER("455904d82c4a1b971e2bf0f6c20216fc"),
    deezerTrackId: 2154989257,
    verified: true,
  },
  {
    id: "c-alrima-bobo",
    artist: "Alrima",
    track: "Bobo",
    year: 2024,
    role: "Composition (avec Théo Well, Bate)",
    accent: ["#b31620", "#5e7fa3"],
    coverUrl: DEEZER_COVER("729ab4c26e413f000c06b09f7bb1cae4"),
    deezerTrackId: 2564966472,
    verified: true,
  },
  {
    id: "c-yaro-cvagagner",
    artist: "Dr. Yaro & La Folie",
    track: "Ca Va Aller",
    year: 2024,
    role: "Composition (avec Sousa, Fernand, Keto)",
    accent: ["#7fa0c4", "#242f40"],
    coverUrl: DEEZER_COVER("3bb57fe9db04e2b7bcda030b30e72402"),
    deezerTrackId: 2655771672,
    verified: true,
  },
  {
    id: "c-fayv-peu-de-temps",
    artist: "FAYV",
    track: "Peu De Temps Après",
    year: 2024,
    role: "Composition · album MONÊRÊS",
    accent: ["#ea2630", "#242f40"],
    coverUrl: DEEZER_COVER("f8c972e5ad0c9e46194531c3c40d6c23"),
    deezerTrackId: 2852254122,
    verified: true,
  },
  {
    id: "c-fayv-besoin-de-toi",
    artist: "FAYV feat. Jul",
    track: "Besoin De Toi",
    year: 2024,
    role: "Composition · album MONÊRÊS",
    accent: ["#f4efe6", "#6e0f14"],
    coverUrl: DEEZER_COVER("f8c972e5ad0c9e46194531c3c40d6c23"),
    deezerTrackId: 2852254132,
    verified: true,
  },
  {
    id: "c-fayv-dans-le-noir",
    artist: "FAYV feat. YL",
    track: "Dans Le Noir",
    year: 2024,
    role: "Composition · album MONÊRÊS",
    accent: ["#242f40", "#ea2630"],
    coverUrl: DEEZER_COVER("f8c972e5ad0c9e46194531c3c40d6c23"),
    deezerTrackId: 2852254162,
    verified: true,
  },
  {
    id: "c-niro-everyday",
    artist: "Niro",
    track: "Everyday",
    year: 2025,
    role: "Composition · album HAYATI",
    accent: ["#b31620", "#1a2433"],
    coverUrl: DEEZER_COVER("bbd575b9b81dfab5c6eb8319d898887a"),
    deezerTrackId: 3437485081,
    verified: true,
  },
  {
    id: "c-niro-plus-pareil",
    artist: "Niro feat. Gazo",
    track: "Plus pareil",
    year: 2025,
    role: "Composition · album HAYATI",
    accent: ["#ea2630", "#5e7fa3"],
    coverUrl: DEEZER_COVER("bbd575b9b81dfab5c6eb8319d898887a"),
    deezerTrackId: 3437485111,
    verified: true,
  },
  {
    id: "c-elhkmer-papillon",
    artist: "Elh Kmer feat. Nakah",
    track: "Papillon",
    year: 2022,
    role: "Composition",
    accent: ["#6e0f14", "#f4efe6"],
    coverUrl: DEEZER_COVER("69d0605694b2d07ebd9e68341897f024"),
    deezerTrackId: 1895976387,
    verified: true,
  },
  {
    id: "c-elhkmer-milla",
    artist: "Elh Kmer",
    track: "Milla",
    year: 2024,
    role: "Composition",
    accent: ["#b31620", "#242f40"],
    coverUrl: DEEZER_COVER("80fd0add97740d4a12ed33eeb2db1119"),
    deezerTrackId: 2847391042,
    verified: true,
  },
  {
    id: "c-boitenoire-mon-enfer",
    artist: "Boîte Noire feat. Da Uzi",
    track: "Mon Enfer",
    year: 2025,
    role: "Composition",
    accent: ["#0a0e15", "#ea2630"],
    coverUrl: DEEZER_COVER("9a652a21230d0db6a51d272bd56d0272"),
    deezerTrackId: 3590249901,
    verified: true,
  },
  {
    id: "c-zakaria-cameleon",
    artist: "Zakaria Springer",
    track: "Caméléon",
    year: 2024,
    role: "Composition",
    accent: ["#7fa0c4", "#0a0e15"],
    coverUrl: DEEZER_COVER("f61b39a5beb987f1fa1126af14fa8770"),
    deezerTrackId: 2783370892,
    verified: true,
  },
  {
    id: "c-jayel-autotune",
    artist: "Jayel",
    track: "Autotuné",
    year: 2024,
    role: "Composition · album Trend",
    accent: ["#ea2630", "#1a2433"],
    coverUrl: DEEZER_COVER("90ba0e323fdba9db5243bec3f5a6ab9d"),
    deezerTrackId: 3022533651,
    verified: true,
  },
  {
    id: "c-jayel-sans-remede",
    artist: "Jayel",
    track: "Sans remède",
    year: 2023,
    role: "Composition · album Puzzle",
    accent: ["#c7dcef", "#0a0e15"],
    coverUrl: DEEZER_COVER("59313c862e0c4b91461197b59b36a315"),
    deezerTrackId: 2574059402,
    verified: true,
  },
  {
    id: "c-sasso-dans-la-loc",
    artist: "Sasso",
    track: "Dans la loc",
    role: "Composition",
    accent: ["#5e7fa3", "#6e0f14"],
    // not yet released — no confident Deezer match, falls back to the accent gradient
    verified: true,
  },
  {
    id: "c-houdi-medicament",
    artist: "HOUDI & Anyme023",
    track: "Médicament",
    year: 2026,
    role: "Composition (avec PushK, Giovanni, Loup Millon)",
    accent: ["#5e7fa3", "#ea2630"],
    coverUrl: DEEZER_COVER("a1832f9e4da3c37625a8cb78a9e496dc"),
    deezerTrackId: 4004703631,
    verified: true,
  },
  {
    id: "c-niro-rania",
    artist: "Niro",
    track: "Rania",
    year: 2026,
    role: "Composition (avec Ryuk)",
    accent: ["#b31620", "#7fa0c4"],
    coverUrl: DEEZER_COVER("9c584eac5d9f0c48b7fe8281deaba942"),
    deezerTrackId: 4319492292,
    verified: true,
  },
  {
    id: "c-mauvais-etat",
    artist: "Naifos, YZY & Akira",
    track: "Mauvais état",
    year: 2026,
    role: "Artiste · 3 versions (trap, acoustique, afrohouse)",
    accent: ["#ea2630", "#f4efe6"],
    coverUrl: DEEZER_COVER("4bdf1824cb2de70c28fd31964a9eba03"),
    deezerTrackId: 4220850222,
    verified: true,
  },
  {
    id: "c-jules-cesar",
    artist: "Kaneki",
    track: "Jules César",
    role: "Production",
    accent: ["#5e7fa3", "#1a2433"],
    coverUrl: DEEZER_COVER("bd7fafcc3cdf4d4d695373f77cdcf170"),
    deezerTrackId: 1626014092,
    certification: "Or",
    verified: true,
  },
  {
    id: "c-lundi",
    artist: "Yaro",
    track: "Lundi",
    role: "Production",
    accent: ["#5e7fa3", "#242f40"],
    coverUrl: DEEZER_COVER("163130c95fafad87a81cb8630be5eca9"),
    deezerTrackId: 4305115272,
    verified: true,
  },
  {
    id: "c-marbella",
    artist: "Béné (FRA)",
    track: "Marbella",
    role: "Production",
    accent: ["#f4efe6", "#0a0e15"],
    coverUrl: DEEZER_COVER("911bf51a8064bdd544c06d09bf007604"),
    deezerTrackId: 2165046127,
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
  cover_url: string | null;
  deezer_track_id: number | null;
  certification: Certification | null;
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
    coverUrl: row.cover_url ?? undefined,
    deezerTrackId: row.deezer_track_id ?? undefined,
    certification: row.certification ?? undefined,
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
