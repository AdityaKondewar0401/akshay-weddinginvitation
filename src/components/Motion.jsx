import { motion, useReducedMotion } from 'framer-motion';
import { Fragment, useId, useMemo } from 'react';

const ease = [0.22, 1, 0.36, 1];

/*
  "Soft" motion used across the site: an over-damped spring that glides in and
  settles without any bounce, and a slow ease that starts gently and melts to a stop.
*/
export const SOFT_EASE = [0.16, 1, 0.3, 1];
export const soft = (delay = 0) => ({ type: 'spring', stiffness: 42, damping: 16, mass: 1, delay });

/* Letters rise into place one by one, out of a soft blur. */
export function SplitText({ text, delay = 0, stagger = 0.06, style, className, inView = false, show = true, shimmer = false, blur = 8 }) {
  const words = [];
  let pos = 0;
  text.split(' ').forEach((t) => { words.push({ text: t, start: pos }); pos += [...t].length + 1; });
  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const child = {
    hidden: { opacity: 0, y: '0.45em', rotateX: -40, filter: `blur(${blur}px)` },
    show: { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)', transition: { duration: 1.5, ease: SOFT_EASE } },
  };
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.6 } }
    : { initial: 'hidden', animate: show ? 'show' : 'hidden' };
  return (
    <motion.span aria-label={text} className={className} style={{ display: 'inline-block', perspective: 600, ...style }} variants={parent} {...trigger}>
      {words.map((w, wi) => (
        <Fragment key={wi}>
        <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
          {[...w.text].map((ch, j) => {
            const i = w.start + j;
            return (
              <motion.span key={i} aria-hidden="true" variants={child} style={{ display: 'inline-block', transformOrigin: '50% 100%', whiteSpace: 'pre' }}>
          {shimmer ? (
            <motion.span
              style={{
                display: 'inline-block',
                backgroundImage: 'linear-gradient(100deg, #4a0e14 0%, #4a0e14 42%, #e9c46a 50%, #4a0e14 58%, #4a0e14 100%)',
                backgroundSize: '400% 100%',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
              initial={{ backgroundPosition: '100% 0%' }}
              animate={{ backgroundPosition: ['100% 0%', '0% 0%'] }}
              transition={{ duration: 1.6, delay: delay + 1.2 + i * 0.07, repeat: Infinity, repeatDelay: 5, ease: 'easeInOut' }}
            >
              {ch}
            </motion.span>
          ) : ch}
        </motion.span>
            );
          })}
        </span>
        {wi < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </motion.span>
  );
}

/* Marigold, jasmine and rose petals with real shading, drifting down. */
export function Petals({ count = 18, height = 1000, seed = 7, zIndex = 3 }) {
  const id = useId();
  const petals = useMemo(() => {
    let s = seed;
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: count }, (_, i) => ({
      i,
      left: r() * 100,
      size: 10 + r() * 12,
      dur: 10 + r() * 10,
      delay: -r() * 20,
      drift: 30 + r() * 60,
      spin: 180 + r() * 360,
      kind: ['marigold', 'jasmine', 'rose', 'marigold', 'jasmine'][i % 5],
      blur: r() > 0.75 ? 1.2 : 0,
    }));
  }, [count, seed]);

  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex }}>
      {petals.map((p) => (
        <motion.div
          key={p.i}
          style={{ position: 'absolute', left: `${p.left}%`, top: -40, width: p.size, height: p.size * 1.25, filter: p.blur ? `blur(${p.blur}px)` : undefined }}
          animate={{ y: [0, height], x: [0, p.drift, -p.drift / 2, p.drift / 3, 0], rotate: [0, p.spin], rotateY: [0, 180, 360] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'linear' }}
        >
          <svg viewBox="0 0 20 25" width="100%" height="100%" style={{ filter: 'drop-shadow(0 2px 2px rgba(60,20,0,.25))' }}>
            <defs>
              <radialGradient id={`${id}-m${p.i}`} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ffd27a" /><stop offset=".55" stopColor="#f39a1e" /><stop offset="1" stopColor="#c8620c" /></radialGradient>
              <radialGradient id={`${id}-j${p.i}`} cx="40%" cy="30%" r="75%"><stop offset="0" stopColor="#fffdf6" /><stop offset=".7" stopColor="#f6ecd6" /><stop offset="1" stopColor="#dccba3" /></radialGradient>
              <radialGradient id={`${id}-r${p.i}`} cx="40%" cy="30%" r="75%"><stop offset="0" stopColor="#e0485a" /><stop offset=".6" stopColor="#a8172b" /><stop offset="1" stopColor="#6d0a18" /></radialGradient>
            </defs>
            {p.kind === 'marigold' && <path d="M10 1 C16 4 19 11 17 18 C15 23 5 23 3 18 C1 11 4 4 10 1Z" fill={`url(#${id}-m${p.i})`} />}
            {p.kind === 'jasmine' && <path d="M10 0 C17 7 15 20 10 25 C5 20 3 7 10 0Z" fill={`url(#${id}-j${p.i})`} />}
            {p.kind === 'rose' && <path d="M10 2 C18 4 19 15 14 21 C11 24 7 24 5 21 C0 15 2 4 10 2Z" fill={`url(#${id}-r${p.i})`} />}
            <path d="M10 4 C11 10 11 16 10 21" stroke="rgba(120,60,0,.2)" strokeWidth=".6" fill="none" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/* Gold dust that floats up slowly in dark sections. */
export function GoldDust({ count = 26, seed = 3 }) {
  const dots = useMemo(() => {
    let s = seed;
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: count }, (_, i) => ({ i, x: r() * 100, y: 20 + r() * 80, size: 1.5 + r() * 2.5, dur: 6 + r() * 8, delay: -r() * 10 }));
  }, [count, seed]);
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {dots.map((d) => (
        <motion.span
          key={d.i}
          style={{ position: 'absolute', left: `${d.x}%`, top: `${d.y}%`, width: d.size, height: d.size, borderRadius: '50%', background: '#f6d88a', boxShadow: '0 0 6px 2px rgba(246,216,138,.6)' }}
          animate={{ y: [0, -120], opacity: [0, 1, 0] }}
          transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

/* Brass temple bell on a chain, swinging. */
// chain: how long the chain is, as a multiple of the original length (1 = original).
export function Bell({ side = 'left', top = 0, delay = 0, size = 1, chain = 1, opening = false, cover = false }) {
  const reduced = useReducedMotion();
  const brassId = useId();
  const brass = `url(#${brassId})`;
  const direction = side === 'left' ? 1 : -1;
  const swing = cover ? 4 : 6;
  const links = Math.round(9 * chain);
  const extra = (links - 9) * 8; // the bell hangs this much lower
  return (
    <motion.svg
      width={44 * size}
      height={(150 + extra) * size}
      viewBox={`0 0 44 ${150 + extra}`}
      aria-hidden="true"
      style={{ position: 'absolute', top, [side]: cover ? 14 : 10, originX: 0.5, originY: 0, zIndex: 4, filter: 'drop-shadow(0 6px 6px rgba(60,20,0,.35))' }}
      initial={reduced ? false : { y: cover ? -180 : -14, opacity: cover ? 1 : 0 }}
      animate={reduced ? {} : { y: 0, opacity: 1, rotate: opening ? [null, -6 * direction, 4 * direction, 0] : [-swing, swing, -swing] }}
      transition={{
        opacity: { duration: 0.58, delay },
        y: { type: 'spring', stiffness: 28, damping: 11, delay },
        rotate: opening
          ? { duration: 1.45, ease: 'easeInOut' }
          : { duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: side === 'left' ? 0 : -1.7 },
      }}
    >
      <defs>
        <linearGradient id={brassId} x1="0" x2="1">
          <stop offset="0" stopColor="#7a5414" /><stop offset=".35" stopColor="#f2d58a" /><stop offset=".55" stopColor="#c99a3a" /><stop offset="1" stopColor="#6b470f" />
        </linearGradient>
      </defs>
      {Array.from({ length: links }, (_, i) => (
        <ellipse key={i} cx="22" cy={4 + i * 8} rx="2.6" ry="4.2" fill="none" stroke={brass} strokeWidth="1.6" />
      ))}
      <g transform={`translate(0 ${extra})`}>
      <path d="M22 74 C20 74 19 78 19 80 H25 C25 78 24 74 22 74Z" fill={brass} />
      <path d="M8 118 C8 92 13 82 22 82 C31 82 36 92 36 118 L41 126 H3 Z" fill={brass} />
      <path d="M6 124 H38" stroke="#5a3a0c" strokeWidth="1" opacity=".5" />
      <path d="M12 104 Q22 100 32 104" stroke="#fff3c8" strokeWidth="1" fill="none" opacity=".6" />
      <circle cx="22" cy="134" r="6" fill={brass} />
      </g>
    </motion.svg>
  );
}
