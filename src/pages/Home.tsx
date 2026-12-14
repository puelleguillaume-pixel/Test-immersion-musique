import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AnimatedPortrait } from "@/components/hero/AnimatedPortrait";
import { InteractivePiano } from "@/components/piano/InteractivePiano";
import { CollabTile } from "@/components/collabs/CollabTile";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { LinkButton, buttonClasses } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { collabs } from "@/data/collabs";
import { beats, grooveEase } from "@/lib/tempo";

const UNTITLED_STREAM_URL =
  import.meta.env.VITE_UNTITLED_STREAM_URL ??
  "https://untitled.stream/library/project/ctYqUIrTeQMvWQE98W7c9";

const featuredCollabs = collabs.slice(0, 4);

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-noir">
        <AnimatedPortrait />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir from-5% via-noir/60 via-40% to-noir/10" />

        <div className="relative z-10 px-6 pb-20 pt-40 sm:px-10 lg:px-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: beats(1), ease: grooveEase, delay: beats(0.3) }}
            className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.35em] text-cuir-bright"
          >
            Pianiste, compositeur & producteur
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: beats(1.2), ease: grooveEase, delay: beats(0.5) }}
            className="max-w-3xl font-display text-5xl font-bold leading-[0.95] text-ivoire sm:text-6xl lg:text-7xl"
          >
            Le piano, vu <span className="text-outline">en reflet.</span>
            <br />
            La prod, comme <span className="text-cuir-bright">signature.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: beats(1), ease: grooveEase, delay: beats(0.9) }}
            className="mt-6 max-w-lg text-brume-pale/90"
          >
            Naifos compose des loops, prods et toplines pour la scène rap française — un pont
            entre la formation classique et la culture urbaine, jamais l'un sans l'autre.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: beats(1), ease: grooveEase, delay: beats(1.2) }}
            className="mt-10"
          >
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-brume-soft">
              Tu es beatmaker ?
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={UNTITLED_STREAM_URL}
                target="_blank"
                rel="noreferrer noopener"
                className={buttonClasses("primary", "md")}
              >
                Toutes mes loops — untitled.stream
              </a>
              <Link
                to="/collabs"
                className="font-display text-sm uppercase tracking-wide text-ivoire/70 underline decoration-cuir-bright/50 underline-offset-4 hover:text-ivoire"
              >
                Voir les collaborations
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Marquee
        items={["LOOPS", "PRODS", "TOPLINES", "PIANO", "TRAP", "DRILL", "93 BPM"]}
        className="border-y border-ivoire/10 bg-noir-soft py-4"
      />

      {/* Piano interactif */}
      <Section
        kicker="Signature sonore"
        title="Le piano n'est jamais montré brut."
        description="Il apparaît en reflet, en fragments, en son. Ici, il se joue — quelques touches, une idée de ce qui se passe en session."
      >
        <Reveal>
          <InteractivePiano />
        </Reveal>
      </Section>

      {/* Collabs preview */}
      <Section
        kicker="Discographie"
        title="Le mur des collabs"
        description="Une partie des crédits de Naifos — cliquer une vignette ouvre le morceau."
        className="bg-noir-soft/40"
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {featuredCollabs.map((c, i) => (
            <CollabTile key={c.id} collab={c} index={i} onHover={() => {}} onSelect={() => {}} />
          ))}
        </div>
        <Reveal className="mt-10 text-center" delay={0.3}>
          <LinkButton to="/collabs" variant="outline">
            Voir toutes les collaborations
          </LinkButton>
        </Reveal>
      </Section>

      {/* CTA */}
      <Section>
        <Reveal className="flex flex-col items-center gap-6 rounded-3xl border border-ivoire/10 bg-key-gradient px-8 py-16 text-center shadow-red-glow">
          <h2 className="font-display text-3xl font-semibold text-ivoire sm:text-4xl">
            Un projet, un morceau, une date ?
          </h2>
          <p className="max-w-md text-brume-pale/80">
            Booking, prods sur-mesure, presse — parlons-en.
          </p>
          <LinkButton to="/contact">Contact &amp; booking</LinkButton>
        </Reveal>
      </Section>
    </div>
  );
}
