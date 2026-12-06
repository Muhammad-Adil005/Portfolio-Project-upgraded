/**
 * Soft aurora behind the hero: three blurred brand-colour blobs that drift and
 * morph on long CSS timers (no JS per frame). Tuned per theme so it reads as a
 * gentle wash on light and a glow on dark.
 */
export default function Beams() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-[10%] -top-[20%] h-[42rem] w-[42rem] rounded-full bg-brand-violet/25 blur-[110px] animate-aurora dark:bg-brand-violet/35" />
      <div className="absolute -right-[12%] top-[5%] h-[36rem] w-[36rem] rounded-full bg-brand-fuchsia/20 blur-[120px] animate-aurora-slow dark:bg-brand-fuchsia/25" />
      <div className="absolute bottom-[-25%] left-[25%] h-[34rem] w-[46rem] rounded-full bg-brand-orange/[0.16] blur-[120px] animate-aurora dark:bg-brand-orange/20 [animation-delay:-6s]" />
      <div className="bg-noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  );
}
