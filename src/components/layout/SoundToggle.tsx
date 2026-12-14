import { useEffect } from "react";
import { motion } from "framer-motion";
import { useAudioStore } from "@/state/audioStore";
import { resumeAudio, playNote, noteToFreq } from "@/lib/audioEngine";
import { beats } from "@/lib/tempo";

// A short, moody arpeggio played on the same synth as the interactive piano
// below — the one sound on the site that's actually Naifos' own instrument,
// rather than a generic ambient drone with no tie to him.
const MOTIF: Array<{ note: string; octave: number }> = [
  { note: "C", octave: 4 },
  { note: "D#", octave: 4 },
  { note: "G", octave: 4 },
  { note: "A#", octave: 4 },
  { note: "C", octave: 5 },
  { note: "A#", octave: 4 },
  { note: "G", octave: 4 },
  { note: "D#", octave: 4 },
];

/**
 * Permanently visible mute toggle for the ambient piano motif — audio never
 * autoplays; this is the only thing that can start it, per the brief.
 */
export function SoundToggle() {
  const { ambientEnabled, toggleAmbient } = useAudioStore();

  useEffect(() => {
    if (!ambientEnabled) return;
    resumeAudio();

    let step = 0;
    const playStep = () => {
      const { note, octave } = MOTIF[step % MOTIF.length];
      playNote(noteToFreq(note, octave), 0.25);
      step += 1;
    };

    playStep();
    const interval = setInterval(playStep, beats(1) * 1000);
    return () => clearInterval(interval);
  }, [ambientEnabled]);

  return (
    <motion.button
      type="button"
      onClick={toggleAmbient}
      whileTap={{ scale: 0.92 }}
      aria-pressed={ambientEnabled}
      aria-label={ambientEnabled ? "Couper le son ambiant" : "Activer le son ambiant"}
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-ivoire/20 bg-noir-soft/80 backdrop-blur transition-colors hover:border-cuir-bright"
    >
      <div className="flex h-4 items-end gap-[3px]">
        {[0.4, 1, 0.6, 0.85].map((h, i) => (
          <motion.span
            key={i}
            className="w-[3px] rounded-full bg-ivoire"
            style={{ height: `${h * 16}px` }}
            animate={
              ambientEnabled
                ? { scaleY: [0.4, 1, 0.5, 0.9], opacity: 1 }
                : { scaleY: 0.3, opacity: 0.35 }
            }
            transition={
              ambientEnabled
                ? { duration: 1.1, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }
                : { duration: 0.3 }
            }
          />
        ))}
      </div>
    </motion.button>
  );
}
