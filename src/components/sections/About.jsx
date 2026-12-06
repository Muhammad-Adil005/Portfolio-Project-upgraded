import { motion } from 'framer-motion';
import { FiAward, FiLayers, FiPackage } from 'react-icons/fi';
import SectionHeading from '../ui/SectionHeading';
import CountUp from '../ui/CountUp';
import Orbit from '../ui/Orbit';
import Shapes from '../ui/Shapes';
import { about, personal } from '../../data/portfolio';
import { fadeUp, scaleIn, stagger, viewport } from '../../utils/motion';

const diffIcons = [FiAward, FiLayers, FiPackage];

export default function About() {
  return (
    <section id="about" className="section relative overflow-hidden bg-canvas">
      <Shapes variant="a" />

      <div className="container-tight relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* visual */}
        <motion.div variants={scaleIn()} initial="hidden" whileInView="show" viewport={viewport} className="order-2 lg:order-1">
          <Orbit
            avatar={personal.avatar}
            name={personal.name}
            inner={['Flutter', 'Dart', 'Firebase']}
            outer={['React JS', 'Node.js', 'PostgreSQL', 'AI Agents', 'Google Maps', 'CI/CD']}
          />
        </motion.div>

        {/* copy */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            className="!mb-8"
            eyebrow="About Me"
            title={[{ t: 'Apps that ' }, { t: 'ship, scale', accent: true }, ' & ', { t: 'delight', accent: true }, '.']}
            subtitle={`${personal.yearsOfExperience} years building Android, iOS and web products for clients across the Gulf, Europe and North America.`}
          />

          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid grid-cols-3 gap-3"
          >
            {about.metrics.map((m) => (
              <motion.div
                key={m.label}
                variants={fadeUp(0, 22)}
                className="border-beam group rounded-2xl bg-surface px-2 py-4 text-center shadow-lift transition-transform duration-500 hover:-translate-y-1.5 dark:shadow-none sm:p-5"
              >
                <div className="display text-gradient text-xl sm:text-3xl">
                  <CountUp value={m.value} />
                </div>
                <div className="mt-1 text-[0.62rem] font-semibold uppercase tracking-wider text-fg/50">{m.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.ul
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="mt-6 flex flex-wrap gap-2.5"
          >
            {about.differentiators.map((d, i) => {
              const Icon = diffIcons[i % diffIcons.length];
              return (
                <motion.li
                  key={d.title}
                  variants={fadeUp(0, 16)}
                  title={d.text}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-fg/10 bg-surface py-1.5 pl-1.5 pr-4 text-sm font-medium text-fg shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-fuchsia/40 dark:shadow-none"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-violet to-brand-orange text-white transition-transform duration-500 group-hover:rotate-[360deg]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {d.title}
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
