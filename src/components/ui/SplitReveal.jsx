import { motion, useReducedMotion } from 'framer-motion';
import { EASE_SOFT } from '../../utils/motion';

/**
 * Masked text reveal: each word (or character) slides up from behind a clip
 * line, staggered. Pass plain text, or an array of { t, accent } tokens so
 * highlighted words get the brand gradient.
 *
 *   by="word" (default) — headings      by="char" — the big hero headline
 *   trigger="view" (default) — on scroll   trigger="mount" — immediately
 */
export default function SplitReveal({
  text,
  as = 'span',
  by = 'word',
  delay = 0,
  stagger,
  trigger = 'view',
  className = '',
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.span;
  const tokens = (Array.isArray(text) ? text : [text]).map((tk) => (typeof tk === 'string' ? { t: tk } : tk));
  const step = stagger ?? (by === 'char' ? 0.028 : 0.06);

  // Flatten into words, keeping which token (accent or not) each came from.
  const words = [];
  tokens.forEach((tk) => {
    tk.t.split(/(\s+)/).forEach((w) => {
      if (w) words.push({ w, accent: tk.accent, muted: tk.muted });
    });
  });

  let i = 0;
  const unit = (content, key, accent, muted) => {
    const d = delay + i++ * step;
    return (
      <span key={key} className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]">
        <motion.span
          className={`inline-block ${accent ? 'text-gradient' : ''} ${muted ? 'text-fg/35' : ''}`}
          variants={{
            hidden: reduce ? { opacity: 0 } : { y: '110%', rotate: 4 },
            show: reduce
              ? { opacity: 1, transition: { duration: 0.4, delay: d } }
              : { y: '0%', rotate: 0, transition: { duration: 0.9, delay: d, ease: EASE_SOFT } },
          }}
        >
          {content}
        </motion.span>
      </span>
    );
  };

  const trig =
    trigger === 'mount'
      ? { initial: 'hidden', animate: 'show' }
      : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-60px' } };

  return (
    <Tag className={className} {...trig} aria-label={tokens.map((t) => t.t).join('')}>
      <span aria-hidden="true">
        {words.map(({ w, accent, muted }, wi) => {
          if (/^\s+$/.test(w)) return <span key={wi}> </span>;
          if (by === 'char') {
            return (
              <span key={wi} className="inline-block whitespace-nowrap">
                {[...w].map((c, ci) => unit(c, `${wi}-${ci}`, accent, muted))}
              </span>
            );
          }
          return unit(w, wi, accent, muted);
        })}
      </span>
    </Tag>
  );
}
