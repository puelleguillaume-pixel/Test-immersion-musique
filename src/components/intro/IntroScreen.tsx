import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { beats, grooveEase } from "@/lib/tempo";

const SEEN_KEY = "naifos-intro-seen";

/**
 * One-time entrance screen on first arrival: a light sweep crosses the
 * screen as "Découvrir son univers" reveals itself, then the whole curtain
 * lifts to uncover the real site underneath. Skippable by click/tap/key,
 * skipped entirely under prefers-reduced-motion, and shown once per
 * browser session (not replayed on internal navigation).
 */
export function IntroScreen() {
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (sessionStorage.getItem(SEEN_KEY)) return;
    sessionStorage.setItem(SEEN_KEY, "1");
    setVisible(true);
  }, [reduced]);

  useEffect(() => {
    if (!visible) return;
    const dismiss = () => setVisible(false);
    const timer = setTimeout(dismiss, beats(7) * 1000);
    window.addEventListener("keydown", dismiss);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", dismiss);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          exit={{ y: "-100%" }}
          transition={{ duration: beats(1.3), ease: grooveEase }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center gap-5 overflow-hidden bg-noir"
        >
          <motion.div
            aria-hidden
            initial={{ x: "-130%" }}
            animate={{ x: "130%" }}
            transition={{ duration: beats(2.8), ease: grooveEase }}
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-ivoire/[0.08] to-transparent"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: beats(1), ease: grooveEase, delay: beats(0.2) }}
            className="font-mono text-xs uppercase tracking-[0.4em] text-brume-soft"
          >
            Naifos
          </motion.p>

          <div className="overflow-hidden px-6 text-center">
            <motion.h1
              initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: beats(1.8), ease: grooveEase, delay: beats(0.4) }}
              className="font-display text-3xl font-bold uppercase tracking-tight text-ivoire sm:text-5xl"
            >
              Découvrir son univers
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: beats(1), ease: grooveEase, delay: beats(1.6) }}
            className="font-mono text-[10px] uppercase tracking-[0.3em] text-brume-soft/70"
          >
            Cliquer pour entrer
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
