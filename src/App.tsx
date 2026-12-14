import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { SoundToggle } from "@/components/layout/SoundToggle";
import { PageTransition } from "@/components/layout/PageTransition";
import { resumeAudio } from "@/lib/audioEngine";

const Home = lazy(() => import("@/pages/Home"));
const Collabs = lazy(() => import("@/pages/Collabs"));
const Univers = lazy(() => import("@/pages/Univers"));
const Contact = lazy(() => import("@/pages/Contact"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-ivoire/20 border-t-cuir-bright" />
    </div>
  );
}

export default function App() {
  const location = useLocation();

  // Some browsers (notably Safari/iOS) only fully unlock Web Audio on the
  // very first user gesture, and only if resume() is kicked off synchronously
  // within that gesture's handler. Doing it here — on literally the first
  // pointerdown/keydown anywhere on the page, not just on a piano key —
  // means the AudioContext usually already has time to finish resuming by
  // the time someone actually taps a key, instead of racing it.
  useEffect(() => {
    const unlock = () => {
      resumeAudio();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
    window.addEventListener("pointerdown", unlock, { once: true, passive: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      <div className="grain-overlay" />
      <CustomCursor />
      <SoundToggle />

      <main>
        <Suspense fallback={<RouteFallback />}>
          <AnimatePresence mode="wait" initial={false}>
            <PageTransition key={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/collabs" element={<Collabs />} />
                <Route path="/univers" element={<Univers />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageTransition>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
