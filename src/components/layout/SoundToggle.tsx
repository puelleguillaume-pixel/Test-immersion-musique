import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useAudioStore } from "@/state/audioStore";
import { resumeAudio } from "@/lib/audioEngine";
import type { Collab } from "@/types";

const PLAYER_ID = "sound-toggle";

// Loaded on first press rather than imported at module scope: this button
// sits outside the lazy-loaded routes, so a static import would pull the
// discography data (and its Supabase client) into every page's initial
// bundle instead of just this one's, on demand.
let poolPromise: Promise<Collab[]> | null = null;
function loadPool(): Promise<Collab[]> {
  if (!poolPromise) {
    poolPromise = import("@/data/collabs").then((m) => m.collabs.filter((c) => c.deezerTrackId));
  }
  return poolPromise;
}

/**
 * Round button that plays a random snippet from Naifos' own discography on
 * each press. There are no isolated-piano stems for these commercial
 * releases (only the full mixed track), so this reuses the same 30s Deezer
 * preview as the collab wall rather than faking a piano-only cut.
 */
export function SoundToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const lastIdRef = useRef<string | null>(null);
  const activePlayerId = useAudioStore((s) => s.activePlayerId);
  const setActivePlayer = useAudioStore((s) => s.setActivePlayer);

  useEffect(() => {
    if (activePlayerId !== PLAYER_ID && audioRef.current) {
      audioRef.current.pause();
      setPlaying(false);
    }
  }, [activePlayerId]);

  const pickTrack = (pool: Collab[]) => {
    const choices = pool.length > 1 ? pool.filter((c) => c.id !== lastIdRef.current) : pool;
    const track = choices[Math.floor(Math.random() * choices.length)];
    lastIdRef.current = track.id;
    return track;
  };

  const handlePress = async () => {
    resumeAudio();
    const audio = audioRef.current;
    if (!audio) return;

    // Every press plays a fresh random track — not a play/pause toggle —
    // so pressing again while one is already running jumps straight to
    // another, rather than just stopping it.
    setLoading(true);
    let track: Collab | undefined;
    try {
      const pool = await loadPool();
      if (pool.length === 0) return;
      track = pickTrack(pool);
      const res = await fetch(`/.netlify/functions/deezer-preview?id=${track.deezerTrackId}`);
      if (!res.ok) throw new Error("preview function unavailable");
      const data = (await res.json()) as { previewUrl?: string };
      if (!data.previewUrl) throw new Error("no preview in response");
      setActivePlayer(PLAYER_ID);
      audio.src = data.previewUrl;
      await audio.play();
      setPlaying(true);
    } catch {
      if (track) window.open(`https://www.deezer.com/track/${track.deezerTrackId}`, "_blank", "noopener,noreferrer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} preload="none" onEnded={() => setPlaying(false)} />
      <motion.button
        type="button"
        onClick={() => void handlePress()}
        whileTap={{ scale: 0.92 }}
        disabled={loading}
        aria-label={playing ? "Écouter un autre extrait aléatoire de Naifos" : "Écouter un extrait aléatoire de Naifos"}
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-ivoire/20 bg-noir-soft/80 backdrop-blur transition-colors hover:border-cuir-bright disabled:opacity-60"
      >
        <div className="flex h-4 items-end gap-[3px]">
          {[0.4, 1, 0.6, 0.85].map((h, i) => (
            <motion.span
              key={i}
              className="w-[3px] rounded-full bg-ivoire"
              style={{ height: `${h * 16}px` }}
              animate={
                playing
                  ? { scaleY: [0.4, 1, 0.5, 0.9], opacity: 1 }
                  : { scaleY: 0.3, opacity: 0.35 }
              }
              transition={
                playing
                  ? { duration: 1.1, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }
                  : { duration: 0.3 }
              }
            />
          ))}
        </div>
      </motion.button>
    </>
  );
}
