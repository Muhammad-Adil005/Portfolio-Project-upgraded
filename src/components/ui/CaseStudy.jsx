import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { FiCheck, FiLock, FiX } from 'react-icons/fi';
import { CategoryBadge, StoreLinks } from './ProjectBits';
import SkillIcon from './SkillIcon';
import { EASE_SOFT } from '../../utils/motion';

/** Full-screen case study for one project. Closes on Esc, backdrop click or the close button. */
export default function CaseStudy({ project, onClose }) {
  const closeRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      // keep keyboard focus inside the dialog
      if (e.key === 'Tab' && panelRef.current) {
        const nodes = panelRef.current.querySelectorAll('a[href], button:not([disabled])');
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  const hasLinks = Object.keys(project.links).length > 0;

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-md" onClick={onClose} aria-hidden="true" />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`cs-${project.slug}`}
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.98 }}
        transition={{ duration: 0.55, ease: EASE_SOFT }}
        className="scrollbar-slim relative max-h-[92vh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-t-[1.75rem] border border-white/10 bg-ink-900 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9)] sm:rounded-[1.75rem]"
        style={{ '--accent': project.accent }}
      >
        {/* header band */}
        <div
          className="relative overflow-hidden px-6 pb-8 pt-7 sm:px-10 sm:pt-10"
          style={{
            backgroundImage: `radial-gradient(90% 120% at 0% 0%, ${project.accent}40, transparent 60%), radial-gradient(70% 100% at 100% 0%, ${project.accent2}26, transparent 60%)`,
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white/80 backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:bg-white hover:text-ink-950 sm:right-6 sm:top-6"
          >
            <FiX className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex flex-wrap items-center gap-2 pr-12">
            <CategoryBadge project={project} />
            {project.platforms.map((p) => (
              <span key={p} className="eyebrow rounded-full border border-white/10 px-2.5 py-1 !text-[0.6rem] text-white/50">
                {p}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-4">
            {project.icon ? (
              <img src={project.icon} alt="" width="64" height="64" className="h-14 w-14 rounded-2xl ring-1 ring-white/10 sm:h-16 sm:w-16" />
            ) : (
              <span
                aria-hidden="true"
                className="display flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-base text-white ring-1 ring-white/10 sm:h-16 sm:w-16"
                style={{ backgroundImage: `linear-gradient(140deg, ${project.accent}, ${project.accent2})` }}
              >
                {project.monogram}
              </span>
            )}
            <div className="min-w-0">
              <h3 id={`cs-${project.slug}`} className="display text-[1.8rem] leading-tight text-white sm:text-[2.4rem]">
                {project.title}
              </h3>
              <p className="text-sm font-medium text-white/55 sm:text-base">{project.kicker}</p>
            </div>
          </div>

          {(hasLinks || project.access) && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <StoreLinks links={project.links} size="md" />
              {!hasLinks && project.access && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white/55">
                  <FiLock className="h-3.5 w-3.5" aria-hidden="true" /> {project.access}
                </span>
              )}
            </div>
          )}
        </div>

        {/* gallery */}
        {project.shots && (
          <div className="border-y border-white/[0.07] bg-black/20 py-6">
            <ul className="scrollbar-slim flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:px-10" aria-label={`${project.title} screenshots`}>
              {project.shots.map((src, i) => (
                <motion.li
                  key={src}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease: EASE_SOFT }}
                  className="shrink-0 snap-start"
                >
                  <img
                    src={src}
                    alt={`${project.title} screenshot ${i + 1}`}
                    loading="lazy"
                    width="506"
                    height="900"
                    className="h-[22rem] w-auto rounded-2xl border border-white/10 object-cover sm:h-[26rem]"
                  />
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        {/* body */}
        <div className="grid gap-10 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <h4 className="eyebrow text-white/40">Overview</h4>
            <div className="mt-4 space-y-4">
              {project.overview.map((p) => (
                <p key={p.slice(0, 24)} className="text-[0.98rem] leading-relaxed text-white/70">
                  {p}
                </p>
              ))}
            </div>

            {project.features.length > 0 && (
              <>
                <h4 className="eyebrow mt-10 text-white/40">Key features</h4>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-white/70">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: `${project.accent}26`, color: project.accent }}
                      >
                        <FiCheck className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="space-y-8">
            {project.client && (
              <div>
                <h4 className="eyebrow text-white/40">Built for</h4>
                <p className="mt-3 text-[0.95rem] font-semibold text-white/80">{project.client}</p>
              </div>
            )}
            {project.tech.length > 0 && (
              <div>
                <h4 className="eyebrow text-white/40">Tech stack</h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[0.8rem] font-semibold text-white/75"
                    >
                      <SkillIcon name={t} className="h-4 w-4" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h4 className="eyebrow text-white/40">Type</h4>
              <p className="mt-3 text-[0.95rem] text-white/70">
                {project.category === 'personal'
                  ? 'Personal product — designed, built and published by me.'
                  : 'Professional / client work.'}
              </p>
            </div>
          </aside>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
