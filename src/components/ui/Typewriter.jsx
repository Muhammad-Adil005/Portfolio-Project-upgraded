import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Types each phrase, holds it, deletes it, then moves to the next. */
export default function Typewriter({ words, className = '', typeMs = 55, holdMs = 1800 }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return undefined;
    const word = words[index % words.length];
    let delay = deleting ? typeMs / 2 : typeMs;
    if (!deleting && text === word) delay = holdMs;
    if (deleting && text === '') delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, typeMs, holdMs, reduce]);

  if (reduce) return <span className={className}>{words.join(' · ')}</span>;

  return (
    <span className={className}>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">
        {text}
        <span className="ml-0.5 inline-block w-[0.55em] animate-[blink_1s_steps(1)_infinite] border-b-2 border-current align-baseline" />
      </span>
    </span>
  );
}
