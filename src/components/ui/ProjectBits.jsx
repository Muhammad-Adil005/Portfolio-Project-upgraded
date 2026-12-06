import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { SiAppstore, SiGoogleplay } from 'react-icons/si';

/** Small pieces shared by the project cards and the case-study view. */

export function CategoryBadge({ project, className = '' }) {
  const personalProduct = project.category === 'personal';
  return (
    <span
      className={`eyebrow inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 !text-[0.6rem] ${
        personalProduct
          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
          : 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300'
      } ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${personalProduct ? 'bg-emerald-400' : 'bg-sky-400'}`}
        aria-hidden="true"
      />
      {personalProduct ? 'My product' : 'Client project'}
    </span>
  );
}

export function StoreLinks({ links, size = 'sm' }) {
  const pad = size === 'sm' ? 'px-3.5 py-2 text-[0.72rem]' : 'px-5 py-3 text-sm';
  const base = `inline-flex items-center gap-2 rounded-full font-semibold transition-all duration-300 ${pad}`;
  return (
    <>
      {links.play && (
        <a
          href={links.play}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} bg-fg text-canvas hover:-translate-y-0.5 hover:shadow-lift`}
        >
          <SiGoogleplay className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" /> Google Play
        </a>
      )}
      {links.appstore && (
        <a
          href={links.appstore}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} bg-fg text-canvas hover:-translate-y-0.5 hover:shadow-lift`}
        >
          <SiAppstore className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" /> App Store
        </a>
      )}
      {links.live && (
        <a
          href={links.live}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} border border-fg/15 text-fg hover:border-fg/40 hover:bg-fg/[0.06]`}
        >
          Live <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
      {links.github && (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} border border-fg/15 text-fg hover:border-fg/40 hover:bg-fg/[0.06]`}
        >
          <FiGithub className="h-3.5 w-3.5" aria-hidden="true" /> GitHub
        </a>
      )}
    </>
  );
}
