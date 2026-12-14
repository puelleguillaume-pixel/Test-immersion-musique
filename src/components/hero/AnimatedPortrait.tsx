import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const IMAGE_SRC = "/images/naifos-portrait.webp";

/**
 * Hero background: Naifos' own portrait — the piano already sits reflected
 * in his sunglasses, so this is the "piano en reflet" idea in its most
 * literal form, replacing the abstract Three.js scene that used to stand in
 * for it. Position (mouse + scroll parallax) and scale (ambient Ken Burns
 * drift) live on separate elements so their transforms never fight: the
 * wrapper only ever gets translated, the <img> only ever gets scaled.
 */
export function AnimatedPortrait() {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 45, damping: 16, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 45, damping: 16, mass: 0.7 });

  useEffect(() => {
    if (reducedMotion) return;

    const apply = () => {
      x.set(pointer.current.x * -16);
      y.set(pointer.current.y * -10 - scrollProgress.current * 70);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
      apply();
    };

    const onScroll = () => {
      const h = containerRef.current?.clientHeight || window.innerHeight;
      scrollProgress.current = Math.min(Math.max(window.scrollY / h, 0), 1.2);
      apply();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion, x, y]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div className="absolute -inset-8" style={reducedMotion ? undefined : { x: sx, y: sy }}>
        <img
          src={IMAGE_SRC}
          alt=""
          className={cn("h-full w-full object-cover", !reducedMotion && "animate-kenburns")}
          style={{ objectPosition: "42% 14%" }}
        />
      </motion.div>
    </div>
  );
}
