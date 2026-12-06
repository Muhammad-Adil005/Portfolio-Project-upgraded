export default function Beams() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-[10%] -top-[20%] h-[42rem] w-[42rem] rounded-full bg-brand-indigo/25 blur-[110px] animate-aurora dark:bg-brand-indigo/35" />
      <div className="absolute -right-[12%] top-[5%] h-[36rem] w-[36rem] rounded-full bg-brand-blue/20 blur-[120px] animate-aurora-slow dark:bg-brand-blue/25" />
      <div className="absolute bottom-[-25%] left-[25%] h-[34rem] w-[46rem] rounded-full bg-brand-sky/[0.16] blur-[120px] animate-aurora dark:bg-brand-sky/20 [animation-delay:-6s]" />
      <div className="bg-noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  );
}
