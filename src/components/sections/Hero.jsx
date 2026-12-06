import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight, FiDownload, FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import { SiGoogleplay } from 'react-icons/si';
import { marqueeTech, personal, projects, stats } from '../../data/portfolio';
import { EASE_SOFT, fadeUp, stagger } from '../../utils/motion';
import Beams from '../ui/Beams';
import InteractiveGrid from '../ui/InteractiveGrid';
import Magnetic from '../ui/Magnetic';
import Marquee from '../ui/Marquee';
import CountUp from '../ui/CountUp';
import SkillIcon from '../ui/SkillIcon';
import SplitReveal from '../ui/SplitReveal';
import Typewriter from '../ui/Typewriter';

const BADGES = [
  { side: 'left', top: '4%', icon: <SkillIcon name="Flutter" className="h-5 w-5" />, title: 'Flutter Expert', sub: 'BLoC · Riverpod · Clean Arch', delay: 1.0 },
  { side: 'left', top: '38%', icon: <SkillIcon name="React JS" className="h-5 w-5" />, title: 'React Dashboards', sub: 'Admin & analytics web', delay: 1.15 },
  { side: 'left', top: '72%', icon: <SkillIcon name="PostgreSQL" className="h-5 w-5" />, title: 'Node.js + PostgreSQL', sub: 'APIs that scale', delay: 1.3 },
  { side: 'right', top: '14%', icon: <SkillIcon name="AI Agents" className="h-5 w-5" />, title: 'AI Integration', sub: 'LLM APIs · RAG · Agents', delay: 1.1 },
  { side: 'right', top: '50%', icon: <SiGoogleplay className="h-5 w-5 text-emerald-500" />, title: 'Own apps live', sub: 'Gradify · Listiva', delay: 1.25 },
];

function FloatingBadge({ b, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: b.delay, ease: EASE_SOFT }}
      className={`absolute z-20 hidden sm:block ${b.side === 'left' ? '-left-2 lg:-left-10' : '-right-2 lg:-right-8'}`}
      style={{ top: b.top }}
    >
      <div
        className={`flex items-center gap-2.5 rounded-2xl border border-fg/10 bg-surface/80 px-3.5 py-2.5 shadow-lift backdrop-blur-xl ${
          index % 2 ? 'animate-float-delayed' : 'animate-float'
        }`}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-fg/[0.05]">{b.icon}</span>
        <div>
          <div className="text-[0.8rem] font-semibold text-fg">{b.title}</div>
          <div className="text-[0.66rem] text-fg/50">{b.sub}</div>
        </div>
      </div>
    </motion.div>
  );
}

/** Circular "available for work" seal that spins slowly around a centre arrow. */
function RotatingSeal() {
  const text = ' AVAILABLE FOR WORK · OPEN TO REMOTE ·';
  return (
    <a
      href="#contact"
      aria-label="Available for work — get in touch"
      className="group absolute -bottom-4 left-1/2 z-30 hidden h-28 w-28 -translate-x-1/2 sm:block lg:bottom-6 lg:left-auto lg:right-[12%] lg:translate-x-0"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slower">
        <defs>
          <path id="seal-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <circle cx="50" cy="50" r="49" className="fill-surface/90 stroke-fg/10" strokeWidth="1" />
        <text className="fill-fg/70" style={{ fontSize: '8.4px', fontWeight: 600, letterSpacing: '0.2em' }}>
          <textPath href="#seal-circle">{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-violet via-brand-fuchsia to-brand-orange text-white shadow-lg transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
        <FiArrowUpRight className="h-5 w-5" />
      </span>
    </a>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '16%']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.92]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-10%']);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0.2]);

  const storeApps = projects.filter((p) => p.icon && (p.links.play || p.links.appstore));

  return (
    <section id="home" ref={ref} className="relative isolate overflow-hidden bg-canvas pb-10 pt-28 sm:pt-32 lg:pb-14 lg:pt-36">
      <Beams />
      <InteractiveGrid className="[mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]" />

      <motion.div
        style={{ opacity: fade }}
        className="container-tight relative z-10 grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6"
      >
        {/* ── Copy ─────────────────────────────────────────── */}
        <motion.div style={{ y: copyY }} variants={stagger(0.1, 0.2)} initial="hidden" animate="show">
          <motion.div variants={fadeUp()}>
            <span className="label-pill !normal-case !tracking-normal !text-[0.8rem] !font-medium before:!hidden">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {personal.availability} · {personal.location.split('·')[0].trim()}
            </span>
          </motion.div>

          <motion.p variants={fadeUp()} className="mt-7 text-lg font-medium text-fg/60 sm:text-xl">
            Hi, I&rsquo;m <span className="font-semibold text-fg">{personal.name}</span> 👋
          </motion.p>

          <h1 className="display mt-3 text-[2.9rem] leading-[0.98] tracking-[-0.045em] sm:text-[4.2rem] lg:text-[4.6rem] xl:text-[5.2rem]">
            <SplitReveal text="Senior Flutter" by="char" trigger="mount" delay={0.35} className="block" />
            <span className="flex flex-wrap items-center gap-x-4">
              <SplitReveal text={[{ t: 'Developer', accent: true }]} trigger="mount" delay={0.75} className="block" />
              <motion.a
                href="#projects"
                aria-label="Jump to projects"
                initial={{ opacity: 0, scale: 0.4, rotate: -45 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.9, delay: 1.05, ease: EASE_SOFT }}
                className="group inline-flex h-11 w-[4.2rem] shrink-0 items-center justify-center rounded-full bg-fg text-canvas transition-transform duration-300 hover:scale-105 sm:h-14 sm:w-[5.6rem]"
              >
                <FiArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-1 sm:h-6 sm:w-6" />
              </motion.a>
            </span>
          </h1>

          <motion.p variants={fadeUp()} className="mt-5 text-base font-medium text-fg/70 sm:text-lg">
            <span className="text-gradient font-semibold">/</span> <Typewriter words={personal.typed} className="text-fg" />
          </motion.p>

          <motion.p variants={fadeUp()} className="mt-5 max-w-xl text-[1rem] leading-relaxed text-fg/60 sm:text-lg">
            {personal.tagline} With <strong className="font-semibold text-fg">{personal.yearsOfExperience} years</strong> shipping for
            clients across the Gulf, Europe and North America.
          </motion.p>

          <motion.div variants={fadeUp()} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className="btn-gradient">
                View my work <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a href={personal.resumeUrl} download className="btn-ghost">
                <FiDownload className="h-4 w-4" aria-hidden="true" /> Download CV
              </a>
            </Magnetic>
          </motion.div>

          <motion.div variants={fadeUp()} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex items-center gap-2">
              {[
                { href: personal.github, Icon: FiGithub, label: 'GitHub' },
                { href: personal.linkedin, Icon: FiLinkedin, label: 'LinkedIn' },
                { href: personal.whatsapp, Icon: FaWhatsapp, label: 'WhatsApp' },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-fg/10 bg-surface/70 text-fg/60 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-fg/30 hover:text-fg"
                >
                  <Icon className="h-[1.05rem] w-[1.05rem]" />
                </a>
              ))}
            </div>

            <span className="hidden h-6 w-px bg-fg/10 sm:block" />

            {/* apps live on the stores — real listings only */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {storeApps.map((p) => (
                  <a
                    key={p.slug}
                    href={p.links.play || p.links.appstore}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${p.title} on ${p.links.play ? 'Google Play' : 'the App Store'}`}
                    aria-label={`${p.title} on ${p.links.play ? 'Google Play' : 'the App Store'}`}
                    className="relative rounded-xl ring-2 ring-canvas transition-transform duration-300 hover:z-10 hover:-translate-y-1 hover:scale-110"
                  >
                    <img src={p.icon} alt="" width="40" height="40" className="h-10 w-10 rounded-xl" />
                  </a>
                ))}
              </div>
              <span className="text-xs font-medium leading-tight text-fg/50">
                Apps live on
                <br />
                Google Play &amp; App Store
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Portrait ─────────────────────────────────────── */}
        <motion.div style={{ y: portraitY, scale: portraitScale }} className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
          <div className="relative">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, delay: 0.2, ease: EASE_SOFT }}
              className="absolute left-1/2 top-[44%] -z-10 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-brand-violet/40 via-brand-fuchsia/30 to-brand-orange/30 blur-3xl sm:h-[28rem] sm:w-[28rem]"
            />
            <motion.div
              aria-hidden="true"
              className="absolute left-1/2 top-[46%] -z-10 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-fg/15 sm:h-[25rem] sm:w-[25rem]"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 50, ease: 'linear', repeat: Infinity }}
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-brand-fuchsia shadow-[0_0_18px_4px_rgba(217,70,239,0.6)]" />
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-brand-orange shadow-[0_0_16px_4px_rgba(249,115,22,0.6)]" />
            </motion.div>

            <motion.img
              src={personal.portrait}
              alt={`${personal.name}, ${personal.role}`}
              width="1000"
              height="1200"
              fetchpriority="high"
              initial={{ opacity: 0, y: 60, clipPath: 'inset(100% -30% -30% -30%)' }}
              animate={{ opacity: 1, y: 0, clipPath: 'inset(-30% -30% -30% -30%)' }}
              transition={{ duration: 1.3, delay: 0.3, ease: EASE_SOFT }}
              className="relative z-10 mx-auto w-full max-w-[23rem] select-none mask-fade-b lg:max-w-[26rem]"
            />

            {BADGES.map((b, i) => (
              <FloatingBadge key={b.title} b={b} index={i} />
            ))}
            <RotatingSeal />
          </div>
        </motion.div>
      </motion.div>

      {/* ── Stats strip ──────────────────────────────────── */}
      <div className="container-tight relative z-10 mt-14 lg:mt-8">
        <motion.dl
          variants={stagger(0.08, 1.1)}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 overflow-hidden rounded-3xl border border-fg/[0.08] bg-surface/70 backdrop-blur-xl sm:grid-cols-4"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              variants={fadeUp(0, 18)}
              className={`group relative px-4 py-6 text-center transition-colors duration-300 hover:bg-fg/[0.03] ${
                i % 2 ? '' : 'border-r border-fg/[0.08]'
              } ${i < 2 ? 'border-b border-fg/[0.08] sm:border-b-0' : ''} ${i === 1 ? 'sm:border-r' : ''}`}
            >
              <dd className="display text-[1.9rem] text-fg sm:text-[2.2rem]">
                <CountUp value={s.value} className="text-gradient" />
              </dd>
              <dt className="mt-1 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-fg/45">{s.label}</dt>
            </motion.div>
          ))}
        </motion.dl>
      </div>

      {/* ── Tech marquee ─────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="relative z-10 mt-12"
      >
        <Marquee speed={40}>
          {marqueeTech.map((t) => (
            <div
              key={t}
              className="mx-5 flex shrink-0 items-center gap-2.5 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 sm:mx-8"
            >
              <SkillIcon name={t} className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="whitespace-nowrap text-sm font-medium text-fg/80 sm:text-base">{t}</span>
            </div>
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}
