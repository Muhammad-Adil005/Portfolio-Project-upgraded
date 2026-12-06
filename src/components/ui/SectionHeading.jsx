import { motion } from 'framer-motion';
import SplitReveal from './SplitReveal';
import { fadeUp, viewport } from '../../utils/motion';

/**
 * Section heading: eyebrow pill, a masked word-by-word title reveal, subtitle.
 * `title` is an array of strings / { t, accent, muted } tokens. Every heading
 * on the site uses the same face, size scale and weight.
 */
export default function SectionHeading({ eyebrow, title, subtitle, center = false, className = '' }) {
  const tokens = (Array.isArray(title) ? title : [title]).map((tk) => (typeof tk === 'string' ? { t: tk } : tk));

  return (
    <div className={`mb-14 max-w-3xl ${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <motion.div variants={fadeUp()} initial="hidden" whileInView="show" viewport={viewport} className="mb-6">
          <span className="label-pill">{eyebrow}</span>
        </motion.div>
      )}

      <SplitReveal
        as="h2"
        text={tokens}
        className="display text-[2.1rem] leading-[1.06] sm:text-[2.9rem] lg:text-[3.4rem]"
      />

      {subtitle && (
        <motion.p
          variants={fadeUp(0.25)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className={`mt-5 max-w-2xl text-base leading-relaxed text-fg/60 sm:text-lg ${center ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
