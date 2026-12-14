import type { Certification } from "@/types";
import { cn } from "@/lib/cn";

const STYLES: Record<Certification, string> = {
  Or: "border-amber-300/50 bg-amber-300/10 text-amber-200",
  Platine: "border-slate-300/50 bg-slate-300/10 text-slate-200",
  "Double Platine": "border-slate-300/50 bg-slate-300/10 text-slate-200",
  "Triple Platine": "border-slate-300/50 bg-slate-300/10 text-slate-200",
  Diamant: "border-brume-pale/60 bg-brume-pale/10 text-brume-pale",
};

export function CertificationBadge({
  certification,
  className,
}: {
  certification: Certification;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em]",
        STYLES[certification],
        className,
      )}
    >
      ◆ {certification}
    </span>
  );
}
