import { motion } from 'framer-motion';

/* Fine gold mandala that sits in the corners of a section. */
export function MandalaCorner({ corner = 'tl', size = 150, opacity = 0.35 }) {
  const pos = {
    tl: { top: -size / 2, left: -size / 2 },
    tr: { top: -size / 2, right: -size / 2 },
    bl: { bottom: -size / 2, left: -size / 2 },
    br: { bottom: -size / 2, right: -size / 2 },
  }[corner];
  return (
    <motion.svg
      aria-hidden="true"
      width={size} height={size} viewBox="0 0 200 200"
      fill="none" stroke="#b9893f" strokeWidth="1"
      style={{ position: 'absolute', ...pos, opacity, pointerEvents: 'none' }}
      animate={{ rotate: corner === 'tl' || corner === 'br' ? 360 : -360 }}
      transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
    >
      <circle cx="100" cy="100" r="96" />
      <circle cx="100" cy="100" r="80" strokeDasharray="2 5" />
      <circle cx="100" cy="100" r="34" />
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 22.5} 100 100)`}>
          <path d="M100 66 C110 50 110 36 100 22 C90 36 90 50 100 66Z" />
          <circle cx="100" cy="14" r="3" />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <path key={`p${i}`} transform={`rotate(${i * 45 + 11} 100 100)`} d="M100 66 Q118 80 100 100 Q82 80 100 66Z" />
      ))}
    </motion.svg>
  );
}

/* Gold line divider with a small lotus. */
export function Divider({ width = 180 }) {
  return (
    <svg aria-hidden="true" width={width} height="22" viewBox="0 0 180 22" fill="none" stroke="#b9893f" strokeWidth="1.2" style={{ display: 'block', margin: '0 auto' }}>
      <motion.path d="M0 11 H68" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
      <motion.path d="M180 11 H112" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
      <path d="M90 3 C95 8 95 14 90 19 C85 14 85 8 90 3Z" fill="#e2c78e" />
      <path d="M90 11 C97 6 103 8 106 11 C101 15 95 15 90 11Z M90 11 C83 6 77 8 74 11 C79 15 85 15 90 11Z" />
    </svg>
  );
}

/* Day | big date | month and year, between thin lines. */
export function DateBlock({ date, light = false }) {
  const d = new Date(date);
  const opts = { timeZone: 'Asia/Kolkata' };
  const day = d.toLocaleDateString('en-IN', { ...opts, weekday: 'long' });
  const num = d.toLocaleDateString('en-IN', { ...opts, day: '2-digit' });
  const month = d.toLocaleDateString('en-IN', { ...opts, month: 'long' });
  const year = d.toLocaleDateString('en-IN', { ...opts, year: 'numeric' });
  const c = light ? 'var(--peach)' : 'var(--brown)';
  const line = light ? 'rgba(251,238,224,.4)' : 'rgba(91,52,35,.35)';
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 14, color: c }}>
      <span style={{ font: '400 13px var(--head)', letterSpacing: '.16em', textTransform: 'uppercase', textAlign: 'right', borderTop: `1px solid ${line}`, borderBottom: `1px solid ${line}`, padding: '8px 0' }}>{day}</span>
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 42, damping: 16 }}
        style={{ font: '400 54px/1 var(--serif)' }}
      >
        {num}
      </motion.span>
      <span style={{ font: '400 13px var(--head)', letterSpacing: '.16em', textTransform: 'uppercase', textAlign: 'left', borderTop: `1px solid ${line}`, borderBottom: `1px solid ${line}`, padding: '8px 0' }}>{month} {year}</span>
    </div>
  );
}

/*
  A line-art mandala that draws itself: rings first, then the petals one by one
  around the circle, then the inner lotus. Half of it sits off the page edge,
  so only a half-mandala shows on the left or right. After drawing it turns slowly.
*/
export function DrawnMandala({ side = 'left', top = 200, size = 230, opacity = 0.55, start = true, delay = 0 }) {
  const draw = (d, dur = 1.2) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: start ? { pathLength: 1, opacity: 1 } : {},
    transition: { pathLength: { duration: dur, delay: delay + d, ease: 'easeInOut' }, opacity: { duration: 0.2, delay: delay + d } },
  });
  const pos = side === 'left' ? { left: -size / 2 } : { right: -size / 2 };
  // only the half facing the page needs drawing order: start the petals on the visible side
  const startAngle = side === 'left' ? 0 : 180;
  return (
    <motion.svg
      aria-hidden="true"
      width={size} height={size} viewBox="0 0 200 200"
      fill="none" stroke="#b9893f" strokeWidth="0.9" strokeLinecap="round"
      style={{ position: 'absolute', top, ...pos, opacity, pointerEvents: 'none', zIndex: 0 }}
      animate={start ? { rotate: side === 'left' ? 360 : -360 } : {}}
      transition={{ duration: 160, repeat: Infinity, ease: 'linear', delay: delay + 5 }}
    >
      <motion.circle cx="100" cy="100" r="97" {...draw(0, 1.6)} />
      <motion.circle cx="100" cy="100" r="90" strokeDasharray="1.5 4.5" {...draw(0.3, 1.6)} />
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={`rotate(${startAngle + i * 22.5} 100 100)`}>
          <motion.path d="M100 70 C112 54 112 38 100 22 C88 38 88 54 100 70Z" {...draw(0.9 + i * 0.09, 0.9)} />
          <motion.path d="M100 62 C105 52 105 42 100 32" {...draw(1.3 + i * 0.09, 0.6)} />
          <motion.circle cx="100" cy="13" r="2.6" {...draw(1.6 + i * 0.09, 0.4)} />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <motion.path key={`p${i}`} transform={`rotate(${startAngle + i * 45 + 11.25} 100 100)`} d="M100 70 Q120 82 100 100 Q80 82 100 70Z" {...draw(2.6 + i * 0.1, 0.8)} />
      ))}
      <motion.circle cx="100" cy="100" r="34" {...draw(2.4, 1.2)} />
      <motion.circle cx="100" cy="100" r="12" {...draw(3.4, 0.8)} />
      <motion.circle cx="100" cy="100" r="4" fill="#b9893f" stroke="none" initial={{ scale: 0 }} animate={start ? { scale: 1 } : {}} transition={{ delay: delay + 3.8, type: 'spring', stiffness: 42, damping: 16 }} />
    </motion.svg>
  );
}


/*
  Line drawing of the Tirumala temple: the tiered gopuram with its kalasams,
  the temple walls, a flag, the Seven Hills behind and the sun. Drawn for this
  site in the same thin gold line as the mandalas, it traces itself in, from the
  ground up, the first time it scrolls into view.
*/
const TEMPLE = [
  ["M14 206 H286", 0],
  ["M120 206 V212 H180 V206", 0],
  ["M14 150 Q 33.0 114 52 146 Q 71.0 100 90 146 Q 110.0 108 130 146 Q 150.0 90 170 146 Q 190.0 104 210 146 Q 230.0 96 250 146 Q 268.0 112 286 150 ", 1],
  ["M22 206 V176 H112", 2],
  ["M22 182 H112", 2],
  ["M24.5 176 Q 29.5 166 34.5 176", 3],
  ["M39.5 176 Q 44.5 166 49.5 176", 3],
  ["M54.5 176 Q 59.5 166 64.5 176", 3],
  ["M69.5 176 Q 74.5 166 79.5 176", 3],
  ["M84.5 176 Q 89.5 166 94.5 176", 3],
  ["M99.5 176 Q 104.5 166 109.5 176", 3],
  ["M188 206 V176 H278", 2],
  ["M188 182 H278", 2],
  ["M190.5 176 Q 195.5 166 200.5 176", 3],
  ["M205.5 176 Q 210.5 166 215.5 176", 3],
  ["M220.5 176 Q 225.5 166 230.5 176", 3],
  ["M235.5 176 Q 240.5 166 245.5 176", 3],
  ["M250.5 176 Q 255.5 166 260.5 176", 3],
  ["M265.5 176 Q 270.5 166 275.5 176", 3],
  ["M36 206 V188", 3],
  ["M56 206 V188", 3],
  ["M76 206 V188", 3],
  ["M96 206 V188", 3],
  ["M204 206 V188", 3],
  ["M224 206 V188", 3],
  ["M244 206 V188", 3],
  ["M264 206 V188", 3],
  ["M112 206 V150 H188 V206", 4],
  ["M138 206 V176 Q150 160 162 176 V206", 4],
  ["M112 168 H188 M112 160 H188", 4],
  ["M112.0 150 L116.0 134 H184.0 L188.0 150", 5],
  ["M127.80000000000001 148 V140 Q131.3 136 134.8 140 V148", 5],
  ["M146.5 148 V140 Q150.0 136 153.5 140 V148", 5],
  ["M165.2 148 V140 Q168.7 136 172.2 140 V148", 5],
  ["M112.0 134 L121.0 118 H179.0 L188.0 134", 6],
  ["M130.55 132 V124 Q134.05 120 137.55 124 V132", 6],
  ["M146.5 132 V124 Q150.0 120 153.5 124 V132", 6],
  ["M162.45 132 V124 Q165.95 120 169.45 124 V132", 6],
  ["M117.0 118 L126.0 102 H174.0 L183.0 118", 7],
  ["M133.3 116 V108 Q136.8 104 140.3 108 V116", 7],
  ["M146.5 116 V108 Q150.0 104 153.5 108 V116", 7],
  ["M159.7 116 V108 Q163.2 104 166.7 108 V116", 7],
  ["M122.0 102 L131.0 86 H169.0 L178.0 102", 8],
  ["M136.05 100 V92 Q139.55 88 143.05 92 V100", 8],
  ["M146.5 100 V92 Q150.0 88 153.5 92 V100", 8],
  ["M156.95 100 V92 Q160.45 88 163.95 92 V100", 8],
  ["M127.0 86 L136.0 70 H164.0 L173.0 86", 9],
  ["M138.8 84 V76 Q142.3 72 145.8 76 V84", 9],
  ["M146.5 84 V76 Q150.0 72 153.5 76 V84", 9],
  ["M154.2 84 V76 Q157.7 72 161.2 76 V84", 9],
  ["M132 70 Q150 48 168 70 Z", 10],
  ["M126 70 H174", 10],
  ["M138 61.6 q-3 -4 0 -9 q3 5 0 9 M138 52.6 V48.6", 11],
  ["M144 58.3 q-3 -4 0 -9 q3 5 0 9 M144 49.3 V45.3", 11],
  ["M150 55.0 q-3 -4 0 -9 q3 5 0 9 M150 46.0 V42.0", 11],
  ["M156 58.3 q-3 -4 0 -9 q3 5 0 9 M156 49.3 V45.3", 11],
  ["M162 61.6 q-3 -4 0 -9 q3 5 0 9 M162 52.6 V48.6", 11],
  ["M232 176 V150 M232 150 h12 l-4 4 l4 4 h-12", 6],
  ["M246 64 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0", 12],
  ["M259.0 64.0 L264.0 64.0", 12],
  ["M255.2 73.2 L258.7 76.7", 12],
  ["M246.0 77.0 L246.0 82.0", 12],
  ["M236.8 73.2 L233.3 76.7", 12],
  ["M233.0 64.0 L228.0 64.0", 12],
  ["M236.8 54.8 L233.3 51.3", 12],
  ["M246.0 51.0 L246.0 46.0", 12],
  ["M255.2 54.8 L258.7 51.3", 12],
];

export function TempleLine({ color = '#e2c78e', width = 280, opacity = 0.9, style }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 38 300 182"
      width={width}
      height={width * 182 / 300}
      fill="none" stroke={color} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"
      initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
      style={{ display: 'block', margin: '0 auto', opacity, overflow: 'visible', ...style }}
    >
      <defs>
        {/* hides the hills where the tower stands in front of them */}
        <mask id="temple-hills">
          <rect width="300" height="220" fill="#fff" />
          <path d="M112 150 L112 154 L188 154 L188 150 L183 134 L178 118 L173 102 L168 86 L164 70 L136 70 L132 86 L127 102 L122 118 L117 134 Z" fill="#000" />
        </mask>
      </defs>
      {TEMPLE.map(([d, g], k) => (
        <motion.path
          key={k}
          d={d}
          mask={g === 1 ? 'url(#temple-hills)' : undefined}
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: { pathLength: 1, opacity: 1, transition: { pathLength: { duration: 1.4, delay: 0.2 + g * 0.28, ease: 'easeInOut' }, opacity: { duration: 0.2, delay: 0.2 + g * 0.28 } } },
          }}
        />
      ))}
    </motion.svg>
  );
}