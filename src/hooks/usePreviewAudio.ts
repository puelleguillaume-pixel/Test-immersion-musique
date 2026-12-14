import { useEffect, useRef, useState } from "react";
import { useAudioStore } from "@/state/audioStore";

interface UsePreviewAudioOptions {
  id: string;
  audioUrl?: string;
  /**
   * Deezer track id — used when there's no static `audioUrl`. On first play,
   * a fresh 30s preview link is fetched just-in-time from the deezer-preview
   * Netlify function (Deezer's own preview links are signed and expire in
   * minutes, so one is never stored ahead of time). If that function isn't
   * reachable (local `npm run dev`, or a static drag-and-drop deploy with no
   * functions deployed), falls back to opening the track on Deezer itself
   * in a new tab — so clicking play always actually plays something.
   */
  deezerTrackId?: number;
}

/**
 * Shared play/pause + Deezer-preview-fetch logic behind every play button on
 * the site (the collab wall tiles and the modal's WaveformPlayer). All
 * instances share `activePlayerId` so starting one stops any other playing
 * elsewhere on the page.
 */
export function usePreviewAudio({ id, audioUrl, deezerTrackId }: UsePreviewAudioOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resolvedUrl, setResolvedUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [pendingAutoplay, setPendingAutoplay] = useState(false);
  const activePlayerId = useAudioStore((s) => s.activePlayerId);
  const setActivePlayer = useAudioStore((s) => s.setActivePlayer);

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

  const audioProps = {
    ref: audioRef,
    src,
    preload: "none" as const,
    onTimeUpdate: (e: React.SyntheticEvent<HTMLAudioElement>) => {
      const a = e.currentTarget;
      if (a.duration) setProgress(a.currentTime / a.duration);
    },
    onEnded: () => {
      setPlaying(false);
      setProgress(0);
    },
  };

  return { playing, loading, progress, canPlay, toggle: () => void toggle(), audioProps };
}
