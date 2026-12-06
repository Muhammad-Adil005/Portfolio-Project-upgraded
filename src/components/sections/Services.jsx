import { motion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiCloudLightning,
  FiCpu,
  FiSend,
  FiServer,
  FiShield,
  FiSmartphone,
  FiZap,
} from 'react-icons/fi';
import { SiReact, SiWordpress } from 'react-icons/si';
import SectionHeading from '../ui/SectionHeading';
import TiltCard from '../ui/TiltCard';
import Shapes from '../ui/Shapes';
import { services } from '../../data/portfolio';
import { fadeUp, stagger, viewport } from '../../utils/motion';

const iconMap = {
  mobile: FiSmartphone,
  server: FiServer,
  fire: FiCloudLightning,
  rocket: FiSend,
  bolt: FiZap,
  shield: FiShield,
  ai: FiCpu,
  wordpress: SiWordpress,
  reactnative: SiReact,
};

export default function Services() {
  return (
    <section id="services" className="section relative overflow-hidden bg-canvas-alt">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-32 h-[34rem] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(139,92,246,0.22),transparent_70%)]"
      />
      <Shapes variant="b" />

      <div className="container-tight relative">
        <SectionHeading
          center
          eyebrow="Services"
          title={[{ t: 'What I ' }, { t: 'build for you', accent: true }]}
        />

        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
        >
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || FiZap;
            return (
              <motion.div key={service.title} variants={fadeUp(0, 26)}>
                <TiltCard max={8} glareColor="rgba(255,255,255,0.10)">
                  <a
                    href="#contact"
                    title={service.text}
                    className="border-beam group relative flex h-full flex-col items-center overflow-hidden rounded-[1.6rem] bg-surface px-4 py-8 text-center shadow-lift transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift-lg dark:shadow-none sm:py-10"
                  >
                    {/* hover wash */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-br from-brand-violet/0 via-brand-fuchsia/0 to-brand-orange/0 transition-all duration-500 group-hover:from-brand-violet/[0.08] group-hover:via-brand-fuchsia/[0.05] group-hover:to-brand-orange/[0.08]"
                    />
                    <span
                      aria-hidden="true"
                      className="display pointer-events-none absolute right-3 top-2 text-[2.6rem] leading-none text-fg/[0.05] transition-colors duration-500 group-hover:text-fg/[0.1]"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    {/* icon in orbit rings */}
                    <span className="relative flex h-24 w-24 items-center justify-center">
                      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-violet/[0.12] to-brand-orange/[0.12]" />
                      <span className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-fg/30 animate-spin-slower motion-reduce:animate-none" />
                      <span className="absolute inset-2.5 rounded-full border border-brand-fuchsia/50 transition-transform duration-700 group-hover:scale-125 group-hover:opacity-0" />
                      <span className="absolute inset-0 animate-spin-slow motion-reduce:animate-none [animation-duration:6s]">
                        <span className="absolute left-1/2 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-brand-orange shadow-[0_0_12px_#F97316]" />
                      </span>
                      <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-violet via-brand-fuchsia to-brand-orange text-white shadow-[0_14px_34px_-12px_rgba(217,70,239,0.9)] transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                    </span>

                    <h3 className="display relative mt-5 text-[0.95rem] leading-snug text-fg sm:text-[1.05rem]">
                      {service.title}
                    </h3>
                    <span className="relative mt-3 inline-flex items-center gap-1 text-[0.7rem] font-semibold uppercase tracking-wider text-fg/0 transition-all duration-500 group-hover:text-brand-fuchsia">
                      Let&rsquo;s talk <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
