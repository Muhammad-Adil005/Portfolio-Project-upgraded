import { forwardRef, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiLock, FiMaximize2 } from 'react-icons/fi';
import SectionHeading from '../ui/SectionHeading';
import CaseStudy from '../ui/CaseStudy';
import { CategoryBadge, StoreLinks } from '../ui/ProjectBits';
import { openSource, personal, projects } from '../../data/portfolio';
import { EASE, fadeUp, stagger, viewport } from '../../utils/motion';

const FILTERS = [
  { id: 'all', label: 'All work' },
  { id: 'personal', label: 'My products' },
  { id: 'client', label: 'Client work' },
];

const HASH_PREFIX = '#project/';

/* ── Visuals ───────────────────────────────────────────────── */

/** Three real screenshots fanned out in phone frames; they spread on hover. */
function PhoneFan({ project }) {
  const [left, center, right] = project.shots;
  const phone =
    'absolute bottom-0 w-[30%] max-w-[9.5rem] overflow-hidden rounded-[1.1rem] border-[3px] border-black/80 bg-black shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/10 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]';
  return (
    <div className="absolute inset-x-0 bottom-[-12%] top-[12%]">
      {[
        { src: left, cls: 'left-[13%] z-10 -rotate-[9deg] translate-y-[10%] group-hover:-translate-x-[14%] group-hover:-rotate-[13deg]' },
        { src: right, cls: 'right-[13%] z-10 rotate-[9deg] translate-y-[10%] group-hover:translate-x-[14%] group-hover:rotate-[13deg]' },
        { src: center, cls: 'left-1/2 z-20 -translate-x-1/2 group-hover:-translate-y-[5%] group-hover:scale-[1.04]' },
      ].map(({ src, cls }) => (
        <div key={src} className={`${phone} ${cls}`}>
          <img
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            width="506"
            height="900"
            className="block aspect-[9/16] w-full object-cover object-top"
          />
        </div>
      ))}
    </div>
  );
}

/** For private projects without public screenshots: a typographic "blueprint" built from the real feature list. */
function Blueprint({ project }) {
  const modules = project.features.slice(0, 4);
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000, transparent)',
        }}
      />
      <span
        aria-hidden="true"
        className="display relative select-none text-[5.5rem] leading-none text-white/[0.92] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105 sm:text-[6.5rem]"
        style={{ textShadow: `0 10px 60px ${project.accent}` }}
      >
        {project.monogram}
      </span>
      {modules.length > 0 && (
        <ul aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
          {modules.map((m, i) => {
            const pos = ['left-[6%] top-[14%]', 'right-[6%] top-[22%]', 'left-[8%] bottom-[16%]', 'right-[7%] bottom-[12%]'][i];
            return (
              <li
                key={m}
                className={`absolute ${pos} max-w-[46%] truncate rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-[0.66rem] font-semibold text-white/80 backdrop-blur-md transition-transform duration-700 group-hover:-translate-y-1`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {m}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ── Card ──────────────────────────────────────────────────── */

const ProjectCard = forwardRef(function ProjectCard({ project, onOpen, wide = false }, ref) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.55, ease: EASE }}
      onMouseMove={onMove}
      className={`spotlight-card group relative flex flex-col overflow-hidden ${wide ? "md:col-span-2 lg:grid lg:grid-cols-[1.2fr_1fr]" : ""} rounded-[1.75rem] border border-white/[0.09] bg-white/[0.035] transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]`}
      style={{ '--accent': project.accent }}
    >
      {/* visual */}
      <button
        type="button"
        onClick={() => onOpen(project.slug)}
        aria-label={`Open the ${project.title} case study`}
        className={`relative block aspect-[16/10] w-full overflow-hidden text-left ${wide ? "lg:aspect-auto lg:h-full lg:min-h-[26rem]" : ""}`}
        style={{
          backgroundImage: `radial-gradient(120% 90% at 50% 0%, ${project.accent}55, transparent 60%), radial-gradient(80% 80% at 100% 100%, ${project.accent2}33, transparent 60%), linear-gradient(180deg, #0F0C1D, #0A0814)`,
        }}
      >
        {project.shots ? <PhoneFan project={project} /> : <Blueprint project={project} />}
        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white/80 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
          <FiMaximize2 className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="absolute left-4 top-4">
          <CategoryBadge project={project} className="backdrop-blur-md" />
        </span>
      </button>

      {/* body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start gap-3.5">
          {project.icon ? (
            <img
              src={project.icon}
              alt=""
              loading="lazy"
              width="48"
              height="48"
              className="h-12 w-12 shrink-0 rounded-[0.9rem] ring-1 ring-white/10"
            />
          ) : (
            <span
              aria-hidden="true"
              className="display flex h-12 w-12 shrink-0 items-center justify-center rounded-[0.9rem] text-sm text-white ring-1 ring-white/10"
              style={{ backgroundImage: `linear-gradient(140deg, ${project.accent}, ${project.accent2})` }}
            >
              {project.monogram}
            </span>
          )}
          <div className="min-w-0">
            <h3 className="display text-[1.35rem] leading-tight text-white sm:text-[1.5rem]">
              {project.title}
            </h3>
            <p className="mt-0.5 text-[0.82rem] font-medium text-white/50">{project.kicker}</p>
          </div>
        </div>

        {project.client && (
          <p className="eyebrow mt-4 !text-[0.62rem] text-white/35">{project.client}</p>
        )}

        <p className="mt-3 text-[0.92rem] leading-relaxed text-white/60">{project.summary}</p>

        {project.tech.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[0.68rem] font-medium text-white/65"
              >
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
          <StoreLinks links={project.links} />
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            className="group/cs inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-[0.72rem] font-bold text-white transition-all duration-300 hover:border-[color:var(--accent)] hover:bg-white/[0.06]"
          >
            Case study
            <FiArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cs:-translate-y-0.5 group-hover/cs:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
          {project.access && !Object.keys(project.links).length && (
            <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-medium text-white/35">
              <FiLock className="h-3 w-3" aria-hidden="true" /> Private
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
});

/* ── Section ───────────────────────────────────────────────── */

export default function Projects() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState('all');
  const [openSlug, setOpenSlug] = useState(null);

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );
  const counts = useMemo(
    () => ({
      all: projects.length,
      personal: projects.filter((p) => p.category === 'personal').length,
      client: projects.filter((p) => p.category === 'client').length,
    }),
    []
  );

  // Case studies are deep-linkable: /#project/gradify opens straight into it.
  useEffect(() => {
    const fromHash = () => {
      const { hash } = window.location;
      if (hash.startsWith(HASH_PREFIX)) {
        const slug = hash.slice(HASH_PREFIX.length);
        if (projects.some((p) => p.slug === slug)) {
          setOpenSlug(slug);
          document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });
        }
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const open = useCallback((slug) => {
    setOpenSlug(slug);
    window.history.replaceState(null, '', `${HASH_PREFIX}${slug}`);
  }, []);
  const close = useCallback(() => {
    setOpenSlug(null);
    window.history.replaceState(null, '', '#projects');
  }, []);

  const openProject = projects.find((p) => p.slug === openSlug) || null;

  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden rounded-[2rem] bg-ink-950 py-20 sm:rounded-[3rem] sm:py-28"
    >
      {/* ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-brand-violet/20 blur-[120px] animate-pulse-soft" />
        <div className="absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-brand-orange/[0.14] blur-[120px] animate-pulse-soft [animation-delay:2s]" />
        <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />
      </div>

      <div className="container-tight">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            dark
            className="!mb-0"
            eyebrow="Selected Work"
            title={[
              { t: 'Products I’ve ' },
              { t: 'designed, built', accent: true },
              { t: ' and shipped.', muted: true },
            ]}
            subtitle="My own apps on Google Play, and production platforms I’ve built for logistics, healthcare, sports and retail clients."
          />

          {/* filter */}
          <motion.div
            variants={fadeUp(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            role="tablist"
            aria-label="Filter projects"
            className="relative flex w-full shrink-0 gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-xl sm:w-auto"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`relative flex-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[0.75rem] font-bold transition-colors duration-300 sm:flex-none sm:px-4 sm:text-[0.8rem] ${
                    active ? 'text-ink-950' : 'text-white/55 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {f.label}
                    <span className={`ml-1.5 hidden font-mono text-[0.65rem] min-[380px]:inline ${active ? 'text-ink-950/50' : 'text-white/30'}`}>
                      {counts[f.id]}
                    </span>
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>

        <motion.div layout={!reduce} className="mt-12 grid gap-5 md:grid-cols-2 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard
                key={p.slug}
                project={p}
                onOpen={open}
                wide={i === 0 && visible.length % 2 === 1}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* open source */}
        <div className="mt-24 sm:mt-28">
          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <motion.p variants={fadeUp()} className="eyebrow text-brand-coral">
                Open source
              </motion.p>
              <motion.h3 variants={fadeUp()} className="display mt-3 text-[1.75rem] leading-tight text-white sm:text-[2.1rem]">
                More from my GitHub
              </motion.h3>
            </div>
            <motion.a
              variants={fadeUp()}
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass !px-5 !py-2.5 !text-xs self-start sm:self-auto"
            >
              <FiGithub className="h-4 w-4" aria-hidden="true" /> All repositories
            </motion.a>
          </motion.div>

          <motion.ul
            variants={stagger(0.07)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {openSource.map((r) => (
              <motion.li key={r.github} variants={fadeUp(0, 24)}>
                <a
                  href={r.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 transition-all duration-400 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-white/70">
                      <FiGithub className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <FiArrowUpRight
                      className="h-4 w-4 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-coral"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="display mt-4 text-[1.05rem] text-white">{r.title}</h4>
                  <p className="eyebrow mt-1 !text-[0.6rem] text-white/35">{r.kicker}</p>
                  <p className="mt-3 text-[0.85rem] leading-relaxed text-white/55">{r.description}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {r.tech.map((t) => (
                      <li key={t} className="font-mono text-[0.66rem] text-white/40">
                        #{t.replace(/\s+/g, '')}
                      </li>
                    ))}
                  </ul>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      <AnimatePresence>
        {openProject && <CaseStudy key={openProject.slug} project={openProject} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
