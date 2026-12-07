import { forwardRef, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiLock, FiMaximize2 } from 'react-icons/fi';
import Shapes from '../ui/Shapes';
import LogisticsVisual from '../ui/LogisticsVisual';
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

function PhoneFan({ project }) {
  const [left, center, right] = project.shots;
  const phone =
    'absolute bottom-0 w-[30%] max-w-[9.5rem] overflow-hidden rounded-[1.1rem] border-[3px] border-neutral-900 bg-neutral-900 shadow-[0_30px_60px_-20px_rgba(10,5,30,0.6)] ring-1 ring-fg/10 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]';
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

function Blueprint({ project }) {
  const modules = project.features.slice(0, 4);
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(var(--grid) / .07) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--grid) / .07) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000, transparent)',
        }}
      />
      {project.illustration ? (
        <img
          src={project.illustration}
          alt=""
          loading="lazy"
          className="relative w-[78%] max-w-[26rem] animate-float object-contain transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105 motion-reduce:animate-none"
          style={{ filter: `drop-shadow(0 24px 40px ${project.accent}55)` }}
        />
      ) : project.icon ? (
        <img
          src={project.icon}
          alt=""
          loading="lazy"
          width="128"
          height="128"
          className="relative h-28 w-28 rounded-[1.75rem] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-3 group-hover:scale-110 sm:h-32 sm:w-32"
          style={{ boxShadow: `0 24px 70px -12px ${project.accent}` }}
        />
      ) : (
        <span
          aria-hidden="true"
          className="display relative select-none text-[5.5rem] leading-none text-fg/90 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105 sm:text-[6.5rem]"
          style={{ textShadow: `0 10px 60px ${project.accent}` }}
        >
          {project.monogram}
        </span>
      )}
      {!project.illustration && modules.length > 0 && (
        <ul aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
          {modules.map((m, i) => {
            const pos = ['left-[6%] top-[14%]', 'right-[6%] top-[22%]', 'left-[8%] bottom-[16%]', 'right-[7%] bottom-[12%]'][i];
            return (
              <li
                key={m}
                className={`absolute ${pos} max-w-[46%] truncate rounded-full border border-fg/10 bg-surface/80 px-3 py-1.5 text-[0.68rem] font-medium text-fg/75 shadow-sm backdrop-blur-md transition-transform duration-700 group-hover:-translate-y-1`}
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
      className={`spotlight-card group relative flex flex-col overflow-hidden ${wide ? "md:col-span-2 lg:grid lg:grid-cols-[1.2fr_1fr]" : ""} border-beam rounded-[1.75rem] border border-fg/[0.08] bg-surface shadow-lift transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-lift-lg dark:shadow-none`}
      style={{ '--accent': project.accent }}
    >
      <button
        type="button"
        onClick={() => onOpen(project.slug)}
        aria-label={`Open the ${project.title} case study`}
        className={`relative block aspect-[16/10] w-full overflow-hidden text-left ${wide ? "lg:aspect-auto lg:h-full lg:min-h-[26rem]" : ""}`}
        style={{
          backgroundImage: `radial-gradient(120% 90% at 50% 0%, ${project.accent}40, transparent 62%), radial-gradient(80% 80% at 100% 100%, ${project.accent2}2a, transparent 60%), linear-gradient(180deg, rgb(var(--sunk)), rgb(var(--sunk)))`,
        }}
      >
        {project.shots ? (
          <PhoneFan project={project} />
        ) : project.visual === 'logistics' ? (
          <LogisticsVisual project={project} />
        ) : (
          <Blueprint project={project} />
        )}
        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-fg/10 bg-surface/80 text-fg/80 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
          <FiMaximize2 className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="absolute left-4 top-4">
          <CategoryBadge project={project} className="backdrop-blur-md" />
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start gap-3.5">
          {project.icon ? (
            <img
              src={project.icon}
              alt=""
              loading="lazy"
              width="48"
              height="48"
              className="h-12 w-12 shrink-0 rounded-[0.9rem] ring-1 ring-fg/10"
            />
          ) : (
            <span
              aria-hidden="true"
              className="display flex h-12 w-12 shrink-0 items-center justify-center rounded-[0.9rem] text-sm text-white ring-1 ring-fg/10"
              style={{ backgroundImage: `linear-gradient(140deg, ${project.accent}, ${project.accent2})` }}
            >
              {project.monogram}
            </span>
          )}
          <div className="min-w-0">
            <h3 className="display text-[1.4rem] leading-tight text-fg sm:text-[1.55rem]">
              {project.title}
            </h3>
            <p className="mt-0.5 text-[0.82rem] font-medium text-fg/50">{project.kicker}</p>
          </div>
        </div>

        {project.tech.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.tech.slice(0, 4).map((t) => (
              <li
                key={t}
                className="rounded-full border border-fg/10 bg-fg/[0.03] px-2.5 py-1 text-[0.7rem] font-medium text-fg/65"
              >
                {t}
              </li>
            ))}
            {project.tech.length > 4 && (
              <li className="rounded-full bg-gradient-to-r from-brand-indigo/15 to-brand-sky/15 px-2.5 py-1 text-[0.7rem] font-semibold text-fg/70">
                +{project.tech.length - 4}
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
          <StoreLinks links={project.links} />
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            className="group/cs inline-flex items-center gap-1.5 rounded-full border border-fg/15 px-3.5 py-2 text-[0.74rem] font-semibold text-fg transition-all duration-300 hover:border-[color:var(--accent)] hover:bg-fg/[0.06]"
          >
            Case study
            <FiArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cs:-translate-y-0.5 group-hover/cs:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
          {project.access && !Object.keys(project.links).length && (
            <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-medium text-fg/35">
              <FiLock className="h-3 w-3" aria-hidden="true" /> Private
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
});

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
      className="relative isolate overflow-hidden bg-canvas-alt py-24 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-brand-indigo/[0.12] blur-[120px] dark:bg-brand-indigo/20 animate-pulse-soft" />
        <div className="absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-brand-sky/[0.08] blur-[120px] dark:bg-brand-sky/[0.14] animate-pulse-soft [animation-delay:2s]" />
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />
      </div>
      <Shapes variant="c" className="-z-10" />

      <div className="container-tight">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            className="!mb-0"
            eyebrow="Projects"
            title={[{ t: 'Selected ' }, { t: 'work', accent: true }, '.']}
          />

          <motion.div
            variants={fadeUp(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            role="tablist"
            aria-label="Filter projects"
            className="relative flex w-full shrink-0 gap-1 rounded-full border border-fg/10 bg-surface/80 p-1 shadow-sm backdrop-blur-xl sm:w-auto"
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
                  className={`relative flex-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[0.75rem] font-semibold transition-colors duration-300 sm:flex-none sm:px-4 sm:text-[0.8rem] ${
                    active ? 'text-canvas' : 'text-fg/55 hover:text-fg'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-full bg-fg"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {f.label}
                    <span className={`ml-1.5 hidden text-[0.68rem] min-[380px]:inline ${active ? 'text-canvas/60' : 'text-fg/35'}`}>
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

        <div className="mt-24 sm:mt-28">
          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <motion.p variants={fadeUp()} className="eyebrow text-gradient">
                Open source
              </motion.p>
              <motion.h3 variants={fadeUp()} className="display mt-3 text-[1.9rem] leading-tight text-fg sm:text-[2.3rem]">
                More from my GitHub
              </motion.h3>
            </div>
            <motion.a
              variants={fadeUp()}
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost !px-5 !py-2.5 !text-xs self-start sm:self-auto"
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
                  className="border-beam group relative flex h-full flex-col rounded-2xl border border-fg/[0.08] bg-surface p-5 transition-all duration-400 hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-fg/10 bg-fg/[0.05] text-fg/70">
                      <FiGithub className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <FiArrowUpRight
                      className="h-4 w-4 text-fg/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-sky-light"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="display mt-4 text-[1.1rem] text-fg">{r.title}</h4>
                  <p className="eyebrow mt-1 !text-[0.6rem] text-fg/35">{r.kicker}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {r.tech.map((t) => (
                      <li key={t} className="text-[0.7rem] font-medium text-fg/40">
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
