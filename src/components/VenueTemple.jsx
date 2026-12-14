import { motion } from 'framer-motion';

// Front elevation of the Tirumala Mahadwaram. Coordinates are measured
// from the axis of the doorway, with the original ground line at y = 206.
const sides = [-1, 1];

// The same bottom-to-top pen strokes as the invitation's other temple drawing.
function Stroke({ stage, ...props }) {
  const delay = 0.2 + stage * 0.28;
  return (
    <motion.path {...props} variants={{
      hidden: { pathLength: 0, opacity: 0 },
      show: {
        pathLength: 1, opacity: 1,
        transition: { pathLength: { duration: 1.4, delay, ease: 'easeInOut' }, opacity: { duration: 0.2, delay } },
      },
    }} />
  );
}

function Surroundings() {
  return (
    <>
      <Stroke stage={0} d="M-136 206H136 M-30 206V212H30V206 M-26 209H26" />
      {/* The hills stop at the edges of the wider tower. */}
      <Stroke stage={1} d="M-136 150Q-117 114-98 146Q-80 100-63 146Q-60 140-56 136 M56 136Q60 140 63 146Q80 96 100 146Q118 112 136 150" />
      <Stroke stage={6} d="M82 176V150h12l-4 4 4 4H82" />
      <g transform="translate(96 64)">
        <Stroke stage={12} d="M-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0" />
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 45})`}><Stroke stage={12} d="M13 0h5" /></g>
        ))}
      </g>
    </>
  );
}

function Enclosure() {
  return (
    <>
      {/* Stone gateway, recessed jambs and stepped lintel. */}
      <Stroke stage={4} d="M-57 206V177L-62 169H62L57 177V206 M-59.5 173H59.5 M-57 177H57" />
      <Stroke stage={4} d="M-21 206V181H21V206 M-17 206V187L-14 184H14L17 187V206" />
      <Stroke stage={4} strokeWidth=".85" d="M-24 177L-21 181 M24 177L21 181 M-25 206V201H-21 M25 206V201H21" />
      {sides.map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          {/* Long outer wall and the small domed pavilion beside the entrance. */}
          <Stroke stage={2} d="M80 176H130L128 181H80 M128 181V206 M80 202H128" />
          <Stroke stage={3} strokeWidth=".9" d="M86 202V185L83 181 M105 202V185L102 181 M105 185L108 181 M124 202V185L127 181" />
          <Stroke stage={3} strokeWidth=".85" d="M91 202V194Q91 190 95 188Q99 190 99 194V202 M110 202V194Q110 190 114 188Q118 190 118 194V202" />
          <Stroke stage={3} d="M63 206V178H79V206 M61 178H81L78 174H64Z M64 174Q64 167 71 165Q78 167 78 174 M71 165V161" />
          <Stroke stage={3} strokeWidth=".85" d="M68 174Q68 168 71 165Q74 168 74 174 M63 182H79 M67 192V186H75V192Z M63 202H79" />
          <Stroke stage={4} strokeWidth=".95" d="M21 201H57 M29 177Q29 180 32 182H37Q40 180 40 177 M33 182V198H36V182 M31 201V198H38V201 M44 177Q44 180 47 182H52Q55 180 55 177 M48 182V198H51V182 M46 201V198H53V201" />
        </g>
      ))}
    </>
  );
}

// The ledges are closer together near the ridge. Each tier starts on
// the cornice of the previous one.
const tiers = [
  { base: 169, half: 60, top: 53, height: 24, door: 7, bays: 2 },
  { base: 145, half: 53, top: 47, height: 22, door: 6.5, bays: 2 },
  { base: 123, half: 47, top: 41, height: 21, door: 6, bays: 2 },
  { base: 102, half: 41, top: 35, height: 19, door: 5, bays: 1 },
  { base: 83, half: 35, top: 31, height: 16, door: 4.5, bays: 1 },
];

function ShrineBand({ tier, stage }) {
  const { half, height, door, bays } = tier;
  const inset = door + (bays === 2 ? 12 : 10);
  const sx = (half - inset - 5) / (bays === 2 ? 36 : 22);
  const sy = (height - 7) / (bays === 2 ? 17 : 13);
  return (
    <g transform={`translate(${inset} 0) scale(${sx} ${sy})`} strokeWidth={0.9 / Math.sqrt(sx * sy)}>
      {bays === 2 ? (
        <>
          {/* Recessed bays with long curved eaves and domed corner shrines. */}
          <Stroke stage={stage} d="M0 0V-7H36V0 M3-7V0 M14-7V0 M19 0V-7 M23-7V0 M33-7V0" />
          <Stroke stage={stage} d="M-1-7Q2-9 2-12H15Q15-9 18-7 M5-12Q8.5-19 12-12 M21.5-7Q22-13 28-13.5Q34-13 34.5-7 M28-13.5V-16" />
          <Stroke stage={stage} d="M6-7Q8.5 1 11-7 M26-5V-2 M30-5V-2" />
        </>
      ) : (
        <>
          <Stroke stage={stage} d="M1 0V-6H21V0 M5-6V0 M17-6V0 M9 0V-3H13V0" />
          <Stroke stage={stage} d="M0-6Q3-7 3-10H19Q19-7 22-6 M7-10Q11-16 15-10" />
        </>
      )}
    </g>
  );
}

function Tala({ tier, stage }) {
  const { base, half, top, height, door } = tier;
  const lintel = 6.5 - height;
  const outer = half - 2;
  const relief = (height - 6) / 17;
  return (
    <g transform={`translate(0 ${base})`}>
      {/* Projecting double cornice, with a slight break over the centre. */}
      <Stroke stage={stage} d={`M${-top} ${-height}H${top}l-2 3H12l-1 1H-11l-1-1H${2 - top}Z`} />
      <Stroke stage={stage} d={`M${-door} 0V${lintel + 3}H${door}V0 M${-door - 3} ${lintel}h${door * 2 + 6}l-2 3H${-door - 1}Z`} />
      {sides.map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <Stroke stage={stage} d={`M${outer} 0v-5l1-2-2-1L${top - 2} ${3 - height}`} />
          {/* Paired guardian reliefs in the central recess. */}
          <g transform={`translate(${door + 5.2} 0) scale(${relief})`} strokeWidth={.88 / relief}>
            <Stroke stage={stage} d="M-2.8 0Q-1-3-1.5-6C-5-10-2-11 0-11S5-10 1.5-6Q1-3 2.8 0 M0-11Q-3.5-12 0-15Q3.5-12 0-11" />
          </g>
          <ShrineBand tier={tier} stage={stage} />
        </g>
      ))}
    </g>
  );
}

function Crown() {
  return (
    <>
      {/* Broad barrel roof with swept, carved ends and the central Namam. */}
      <Stroke stage={10} d="M-30 67V54L-23 55H23L30 54V67 M-25 58H-9 M9 58H25" />
      {sides.map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <Stroke stage={10} d="M22 55Q27 52 25 49Q24 47 21 49Q21 44 25 44C29 44 28 49 32 48Q36 51 30 59 M28 51Q32 52 30 54" />
          <Stroke stage={10} strokeWidth=".9" d="M26 55V63L29 67 M12 61v3 M16 60v4 M20 60v4 M24 60v4" />
        </g>
      ))}
      <Stroke stage={10} strokeWidth="1.55" d="M-5.5 57l1 6Q0 67 4.5 63L5.5 57 M0 57v5" />
      {/* The seven gold kalashas sit on a level ridge. */}
      {[-3, -2, -1, 0, 1, 2, 3].map(i => (
        <g key={i} transform={`translate(${i * 5.6} 55)`}>
          <Stroke stage={11} strokeWidth="1" fill="var(--gold-soft)" fillOpacity=".3"
            d="M-1.6 0l.7-1.8C-3.2-3-1.8-5.2 0-5.2S3.2-3 .9-1.8L1.6 0 M-1.6-6.3H1.6Q.4-7.5 0-10Q-.4-7.5-1.6-6.3Z" />
        </g>
      ))}
    </>
  );
}

export default function VenueTemple() {
  return (
    <motion.svg
      aria-hidden="true" viewBox="-150 38 300 182" width="270" height="163.8"
      fill="none" stroke="var(--gold-soft)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"
      initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
      style={{ display: 'block', margin: '0 auto 18px', maxWidth: '100%', height: 'auto', opacity: 0.9, overflow: 'visible' }}
    >
      <Surroundings />
      <Enclosure />
      {tiers.map((tier, i) => <Tala key={tier.base} tier={tier} stage={5 + i} />)}
      <Crown />
    </motion.svg>
  );
}
