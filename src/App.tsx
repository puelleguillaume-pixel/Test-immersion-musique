import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Footer } from "@/components/layout/Footer";
import { IntroScreen } from "@/components/intro/IntroScreen";
import { SoundToggle } from "@/components/layout/SoundToggle";
import { PageTransition } from "@/components/layout/PageTransition";
import { resumeAudio } from "@/lib/audioEngine";

const Home = lazy(() => import("@/pages/Home"));
const Collabs = lazy(() => import("@/pages/Collabs"));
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

  // Footer/nav links swap routes without a full page load, so the browser
  // never resets scroll on its own — without this, navigating from the
  // bottom of a long page (e.g. the footer) leaves the next page's view
  // scrolled just as far down.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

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
      <IntroScreen />
      <SoundToggle />

      <main>
        <Suspense fallback={<RouteFallback />}>
          <AnimatePresence mode="wait" initial={false}>
            <PageTransition key={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/collabs" element={<Collabs />} />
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
