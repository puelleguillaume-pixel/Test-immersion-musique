import { useEffect, useMemo, useRef, useState } from "react";
import { useAudioStore } from "@/state/audioStore";
import { cn } from "@/lib/cn";

interface WaveformPlayerProps {
  id: string;
  audioUrl?: string;
  /**
   * Deezer track id — used when there's no static `audioUrl`. On click, a
   * fresh 30s preview link is fetched just-in-time from the deezer-preview
   * Netlify function (Deezer's own preview links are signed and expire in
   * minutes, so one is never stored ahead of time). If that function isn't
   * reachable (local `npm run dev`, or a static drag-and-drop deploy with no
   * functions deployed), falls back to opening the track on Deezer itself
   * in a new tab — so clicking play always actually plays something.
   */
  deezerTrackId?: number;
  seed: number;
  className?: string;
  barCount?: number;
}

/** Deterministic pseudo-random bars from a numeric seed — same pack always
 * renders the same "shape", no audio decode required for the idle preview. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateBars(seed: number, count: number): number[] {
  const rand = mulberry32(seed);
  const bars: number[] = [];
  let last = 0.4;
  for (let i = 0; i < count; i++) {
    const wobble = (rand() - 0.5) * 0.55;
    last = Math.min(1, Math.max(0.12, last * 0.6 + (0.5 + wobble) * 0.4));
    bars.push(last);
  }
  return bars;
}

export function WaveformPlayer({
  id,
  audioUrl,
  deezerTrackId,
  seed,
  className,
  barCount = 44,
}: WaveformPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resolvedUrl, setResolvedUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [pendingAutoplay, setPendingAutoplay] = useState(false);
  const activePlayerId = useAudioStore((s) => s.activePlayerId);
  const setActivePlayer = useAudioStore((s) => s.setActivePlayer);

  const bars = useMemo(() => generateBars(seed, barCount), [seed, barCount]);
  const src = audioUrl ?? resolvedUrl ?? undefined;
  const canPlay = Boolean(audioUrl || deezerTrackId);

  useEffect(() => {
    if (activePlayerId !== id && audioRef.current) {
      audioRef.current.pause();
      setPlaying(false);
    }
  }, [activePlayerId, id]);

  // Once a freshly-fetched preview URL lands in `src`, actually start it.
  useEffect(() => {
    if (pendingAutoplay && src && audioRef.current) {
      setActivePlayer(id);
      void audioRef.current.play();
      setPlaying(true);
      setPendingAutoplay(false);
    }
  }, [pendingAutoplay, src, id, setActivePlayer]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    if (src) {
      setActivePlayer(id);
      void audio.play();
      setPlaying(true);
      return;
    }

    if (!deezerTrackId) return;

    setLoading(true);
    try {
      const res = await fetch(`/.netlify/functions/deezer-preview?id=${deezerTrackId}`);
      if (!res.ok) throw new Error("preview function unavailable");
      const data = (await res.json()) as { previewUrl?: string };
      if (!data.previewUrl) throw new Error("no preview in response");
      setResolvedUrl(data.previewUrl);
      setPendingAutoplay(true);
    } catch {
      window.open(`https://www.deezer.com/track/${deezerTrackId}`, "_blank", "noopener,noreferrer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <button
        type="button"
        onClick={() => void toggle()}
        disabled={!canPlay || loading}
        aria-label={playing ? "Mettre en pause" : "Écouter l'aperçu"}
        title={canPlay ? undefined : "Aperçu audio à venir"}
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors",
          canPlay
            ? "border-ivoire/30 text-ivoire hover:border-cuir-bright hover:text-cuir-bright"
            : "border-ivoire/10 text-ivoire/25",
        )}
      >
        {loading ? (
          <span className="h-3 w-3 animate-spin rounded-full border-2 border-ivoire/30 border-t-ivoire" />
        ) : playing ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <rect x="1" width="4" height="12" />
            <rect x="7" width="4" height="12" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <path d="M1 0.5 11 6 1 11.5Z" />
          </svg>
        )}
      </button>

      <div className="flex h-9 flex-1 items-end gap-[2px] overflow-hidden">
        {bars.map((h, i) => {
          const barProgress = i / bars.length;
          const isPast = playing && barProgress <= progress;
          return (
            <span
              key={i}
              className={cn(
                "w-full flex-1 rounded-full transition-colors duration-150",
                isPast ? "bg-cuir-bright" : "bg-ivoire/25",
              )}
              style={{ height: `${h * 100}%` }}
            />
          );
        })}
      </div>

      {canPlay && (
        <audio
          ref={audioRef}
          src={src}
          preload="none"
          onTimeUpdate={(e) => {
            const a = e.currentTarget;
            if (a.duration) setProgress(a.currentTime / a.duration);
          }}
          onEnded={() => {
            setPlaying(false);
            setProgress(0);
          }}
        />
      )}
    </div>
  );
}
