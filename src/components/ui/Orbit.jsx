import { motion, useReducedMotion } from 'framer-motion';
import SkillIcon from './SkillIcon';

/**
 * Portrait at the centre of two counter-rotating orbits carrying tech icons.
 * Icons counter-spin so they always stay upright. The 26rem stage is
 * absolutely centred and scaled down on phones so it never overflows.
 */
function Ring({ items, size, duration, reverse, reduce }) {
  return (
    <motion.div
      animate={reduce ? undefined : { rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
      className="absolute left-1/2 top-1/2 rounded-full border border-dashed border-fg/15"
      style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
    >
      {items.map((name, i) => {
        const a = (i / items.length) * Math.PI * 2;
        return (
          <div
            key={name}
            className="absolute left-1/2 top-1/2 -ml-6 -mt-6 h-12 w-12"
            style={{ transform: `translate(${Math.cos(a) * (size / 2)}px, ${Math.sin(a) * (size / 2)}px)` }}
          >
            <motion.div
              animate={reduce ? undefined : { rotate: reverse ? 360 : -360 }}
              transition={{ duration, repeat: Infinity, ease: 'linear' }}
              className="flex h-full w-full items-center justify-center rounded-2xl border border-fg/10 bg-surface shadow-lift dark:shadow-none"
              title={name}
            >
              <SkillIcon name={name} className="h-6 w-6" />
            </motion.div>
          </div>
        );
      })}
    </motion.div>
  );
}

export default function Orbit({ avatar, name, inner, outer }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto h-[19rem] w-full sm:h-[27rem]">
      <div className="absolute left-1/2 top-1/2 -ml-[13rem] -mt-[13rem] h-[26rem] w-[26rem] scale-[0.68] sm:scale-100">
        {/* glow */}
        <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-brand-violet/40 via-brand-fuchsia/30 to-brand-orange/40 blur-3xl animate-pulse-soft" />
        {/* pulse rings */}
        {!reduce &&
          [0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-1/2 -ml-20 -mt-20 h-40 w-40 rounded-full border border-brand-fuchsia/40"
              initial={{ scale: 0.8, opacity: 0.6 }}
              animate={{ scale: 2.4, opacity: 0 }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 1.33, ease: 'easeOut' }}
            />
          ))}

        <Ring items={outer} size={400} duration={40} reduce={reduce} />
        <Ring items={inner} size={250} duration={28} reverse reduce={reduce} />

        {/* centre */}
        <div className="absolute left-1/2 top-1/2 -ml-[4.5rem] -mt-[4.5rem] h-36 w-36 rounded-full bg-[conic-gradient(from_0deg,#4F46E5,#3B82F6,#0EA5E9,#4F46E5)] p-[3px] animate-spin-slow motion-reduce:animate-none">
          <div className="h-full w-full rounded-full bg-canvas p-1.5">
            <img
              src={avatar}
              alt={name}
              loading="lazy"
              width="144"
              height="144"
              className="h-full w-full rounded-full object-cover [animation:spin_18s_linear_infinite_reverse] motion-reduce:[animation:none]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
