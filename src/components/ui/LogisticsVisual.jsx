import { useReducedMotion } from 'framer-motion';
import { FiBox, FiMapPin, FiTruck } from 'react-icons/fi';

const ROUTES = [
  'M40 190 C 110 190, 120 90, 200 100 S 300 40, 360 60',
  'M40 70 C 120 60, 150 170, 230 160 S 330 190, 365 170',
  'M200 100 C 210 140, 220 150, 230 160',
];
const HUBS = [
  [40, 190],
  [40, 70],
  [200, 100],
  [230, 160],
  [360, 60],
  [365, 170],
];

export default function LogisticsVisual({ project }) {
  const reduce = useReducedMotion();
  const a = project.accent;
  const b = project.accent2;

  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
      <svg viewBox="0 0 400 240" className="h-full w-full max-w-[34rem] transition-transform duration-700 group-hover:scale-[1.03]">
        <defs>
          <linearGradient id="px-route" x1="0" x2="1">
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
          <radialGradient id="px-glow">
            <stop offset="0" stopColor={b} stopOpacity="0.55" />
            <stop offset="1" stopColor={b} stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="text-fg" fill="currentColor" opacity="0.05">
          {[
            [70, 110, 50, 40], [140, 30, 60, 36], [260, 90, 46, 50], [300, 120, 60, 30], [90, 30, 30, 22], [250, 190, 70, 26],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="6" />
          ))}
        </g>

        {ROUTES.map((d, i) => (
          <path key={`r${i}`} d={d} fill="none" className="text-fg" stroke="currentColor" strokeOpacity="0.12" strokeWidth="7" strokeLinecap="round" />
        ))}

        {ROUTES.map((d, i) => (
          <path key={`a${i}`} d={d} fill="none" stroke="url(#px-route)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 8">
            {!reduce && <animate attributeName="stroke-dashoffset" from="0" to="-140" dur={`${4 + i}s`} repeatCount="indefinite" />}
          </path>
        ))}

        {HUBS.map(([x, y], i) => (
          <g key={`h${i}`}>
            <circle cx={x} cy={y} r="18" fill="url(#px-glow)">
              {!reduce && <animate attributeName="r" values="10;22;10" dur="3s" begin={`${i * 0.4}s`} repeatCount="indefinite" />}
            </circle>
            <circle cx={x} cy={y} r="5.5" fill={i % 2 ? b : a} stroke="white" strokeWidth="2" />
          </g>
        ))}

        {!reduce &&
          ROUTES.slice(0, 2).map((d, i) => (
            <g key={`p${i}`}>
              <rect x="-6" y="-6" width="12" height="12" rx="3" fill={i ? b : a} stroke="white" strokeWidth="1.5">
                <animateMotion path={d} dur={`${6 + i * 1.5}s`} repeatCount="indefinite" rotate="auto" />
              </rect>
            </g>
          ))}
      </svg>

      <div className="absolute left-[6%] top-[24%] hidden animate-float items-center gap-2 rounded-2xl border border-fg/10 bg-surface/90 p-2.5 shadow-lift backdrop-blur-md motion-reduce:animate-none sm:flex dark:shadow-none">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl text-white" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
          <FiTruck className="h-4 w-4" />
        </span>
        <span className="flex flex-col gap-1">
          <span className="h-1.5 w-14 rounded-full bg-fg/15" />
          <span className="h-1.5 w-9 rounded-full bg-fg/10" />
        </span>
      </div>

      <div className="absolute bottom-[12%] right-[6%] hidden animate-float-delayed rounded-2xl border border-fg/10 bg-surface/90 p-3 shadow-lift backdrop-blur-md motion-reduce:animate-none sm:block dark:shadow-none">
        <div className="flex h-12 items-end gap-1.5">
          {[0.45, 0.8, 0.6, 1, 0.7].map((h, i) => (
            <span
              key={i}
              className="w-2.5 origin-bottom rounded-full motion-safe:animate-[pxbar_2.4s_ease-in-out_infinite]"
              style={{ height: `${h * 100}%`, background: `linear-gradient(to top, ${a}, ${b})`, animationDelay: `${i * 0.25}s` }}
            />
          ))}
        </div>
      </div>

      <div className="absolute right-[10%] top-[10%] hidden animate-float items-center gap-1.5 rounded-full border border-fg/10 bg-surface/90 px-2.5 py-1.5 shadow-lift backdrop-blur-md [animation-delay:1.2s] motion-reduce:animate-none md:flex dark:shadow-none">
        <FiBox className="h-3.5 w-3.5" style={{ color: a }} />
        <FiMapPin className="h-3.5 w-3.5" style={{ color: b }} />
        <span className="h-1.5 w-8 rounded-full bg-fg/15" />
      </div>
    </div>
  );
}
