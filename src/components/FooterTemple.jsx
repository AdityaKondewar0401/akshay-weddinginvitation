// A small elevation of the Tirumala gateway. Leave open space between the
// carved bays so the gold lines stay distinct at the footer's narrowest size.
const sides = [-1, 1];
const tiers = [
  { y: 22, half: 20, height: 9 },
  { y: 31, half: 25, height: 10 },
  { y: 41, half: 30, height: 11 },
  { y: 52, half: 35, height: 12 },
  { y: 64, half: 40, height: 13 },
];

function GopuramTier({ y, half, height }) {
  return (
    <g transform={`translate(0 ${y})`}>
      {/* Projecting eave, recessed centre and paired miniature shrines. */}
      <path d={`M-${half + 2} 0H${half + 2}l-2 2.8H-${half}Z`} fill="currentColor" fillOpacity=".15" />
      <path d={`M-4 ${height}V5.5H4V${height} M-6 5.5H6`} />
      {sides.map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d={`M${half - 1} 3Q${half - 1} ${height - 3} ${half + 4} ${height}`} />
          <g transform={`translate(${half - 6} ${height})`}>
            <path d="M-4 0V-2.5Q0-7.5 4-2.5V0 M-5-2.5H5" strokeWidth="1.05" />
          </g>
          {half >= 30 && <path d={`M10 ${height}v-4q3-7 6 0v4 M9 ${height - 4}h8`} />}
          {half >= 35 && <path d={`M21 5V${height}`} />}
        </g>
      ))}
    </g>
  );
}

function TempleWing() {
  return (
    <>
      {/* A low pillared hall and a lotus-domed shrine. */}
      <path d="M43 81H65 M85 81H110L107 85H85 M43 85H65 M43 95H107V85" />
      <path d="M46 81Q48 80 49 77H60Q61 80 63 81 M52 77Q55 71 58 77 M87 81L90 77H101L104 81 M93 77Q96 71 99 77" />
      {[50, 59, 91, 100].map(x => (
        <path key={x} transform={`translate(${x} 85)`} d="M-2 0L0 3L2 0 M0 3V10 M-2 10V13 M2 10V13" />
      ))}
      <path d="M65 98V76L62 72H88L85 76V98 M65 76H85 M66 72Q66 64 75 61Q84 64 84 72 M71 72Q71 65 75 61Q79 65 79 72 M75 61V56" />
      <path d="M70 98V85Q70 82 75 80Q80 82 80 85V98 M68 87H70 M80 87H82" />
      <circle cx="75" cy="58" r="1.5" fill="currentColor" />
    </>
  );
}

export default function FooterTemple() {
  return (
    <svg aria-hidden="true" className="footer-gopuram" viewBox="-130 0 260 106" color="var(--gold-soft)" fill="none"
      stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <g opacity=".48" strokeWidth="1">
        <path d="M-128 96Q-111 59-93 71Q-83 48-65 56Q-46 23-30 45 M-66 70Q-51 44-38 59" />
        <path d="M30 46Q46 26 60 50Q74 34 91 67Q111 57 128 96 M39 64Q54 39 68 66" />
      </g>
      {sides.map(side => <g key={side} transform={`scale(${side} 1)`}><TempleWing /></g>)}

      {/* Seven kalashas along the ridge, scrolled ends and the tirunamam. */}
      {[-3, -2, -1, 0, 1, 2, 3].map(i => (
        <g key={i} transform={`translate(${i * 4.6} 9)`} fill="currentColor" strokeWidth=".85">
          <path d="M-1.4 0Q0-1 0-2C-3-4 0-5 0-7C0-5 3-4 0-2Q0-1 1.4 0Z" />
        </g>
      ))}
      <path d="M-20 22V13Q-20 9-15 9H15Q20 9 20 13V22 M-17 13H-9 M9 13H17 M-16 17H-10 M10 17H16" />
      <path d="M-20 16Q-26 11-22 7Q-20 5-19 8 M20 16Q26 11 22 7Q20 5 19 8" />
      <path d="M-5.5 12L-4.5 18Q0 22 4.5 18L5.5 12 M0 12V17" strokeWidth="1.9" />
      {tiers.map(tier => <GopuramTier key={tier.y} {...tier} />)}

      <path d="M-47 77H47L43 82H-43Z" fill="currentColor" fillOpacity=".18" />
      <path d="M-43 98V82 M43 98V82 M-14 98V85H14V98 M-10 98V90L-7 87H7L10 90V98" />
      {sides.map(side => (
        <path key={side} transform={`scale(${side} 1)`} d="M18 82L22 86H27L31 82 M23 86V95H26V86 M34 85V95 M14 95H43" />
      ))}
      <path d="M-118 98H118 M-49 101H49 M-17 104H17" />
    </svg>
  );
}
