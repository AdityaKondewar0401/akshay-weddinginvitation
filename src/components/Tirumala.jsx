// The two emblems share a 24-unit drawing, centred at the origin.
function Chakra() {
  return (
    <g fill="none" stroke="var(--gold-text)" strokeWidth="1.45" strokeLinecap="round">
      <circle r="9.2" fill="var(--cream)" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 45})`} d="M0-11.5v2.3 M0-6.4v4" />
      ))}
      <circle r="6.7" stroke="var(--gold)" strokeWidth="1" />
      <circle r="2.3" fill="var(--gold)" stroke="none" />
    </g>
  );
}

function Shankha() {
  return (
    <g fill="none" stroke="var(--gold-text)" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
      <path fill="var(--cream)" d="M-2 11c0-5-6-7-6-12a7 7 0 0 1 6-7l2-3 1.6 3C5-8 8-5 8-2c0 6-6 7-6 13Z" />
      <path d="M-7 2c1-5 6-6 8-4s0 5-2 4c-1 0-1-1-.5-1.5 M-6-5q8-4 13 3 M-3 6q5 0 8-4 M-2 8h4" />
    </g>
  );
}

// The broad white tirunamam on the dark stone face is edged in gold on paper.
function Namam({ outlined = false }) {
  return (
    <g>
      <path fill="var(--cream)" stroke={outlined ? 'var(--gold)' : 'none'} strokeWidth="1.6"
        d="M-13-10l6 2 1.8 11Q0 5 5.2 3L7-8l6-2-2 15Q0 14-11 5Z" />
      <path fill="var(--red)" stroke={outlined ? 'none' : 'var(--gold-soft)'} strokeWidth="1.3"
        d="M0-9Q-5-1 0 4Q5-1 0-9Z" />
    </g>
  );
}

export function VaishnavaSymbols() {
  return (
    <g transform="translate(90 11)">
      <g transform="translate(-24 0) scale(.69)"><Chakra /></g>
      <g transform="scale(.78 .94)"><Namam outlined /></g>
      <g transform="translate(24 0) scale(.72)"><Shankha /></g>
    </g>
  );
}

export function Venkateswara() {
  return (
    <svg role="img" aria-label="Sri Venkateswara Swamy" viewBox="-70 0 140 112" width="80" height="64"
      fill="none" stroke="var(--gold-text)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      style={{ display: 'block', margin: '0 auto 12px', position: 'relative', zIndex: 4, pointerEvents: 'none' }}>
      {/* A fine sunburst behind the kirita. */}
      <g transform="translate(0 59)" stroke="var(--gold)" strokeWidth="1.35">
        <path d="M-49-14a51 51 0 0 1 98 0" opacity=".72" />
        {[-1, 1].map(side => (
          <g key={side} transform={`scale(${side} 1)`}>
            {Array.from({ length: 13 }, (_, i) => (
              <path key={i} transform={`rotate(${20 + i * 7})`} d={i % 2 ? 'M0-55v-3' : 'M0-55v-8'} />
            ))}
          </g>
        ))}
      </g>
      <g transform="translate(-42 59) scale(1.07)"><Chakra /></g>
      <g transform="translate(42 59) scale(1.12)"><Shankha /></g>

      {/* Necklaces, jasmine strands and makara earrings. */}
      <path fill="var(--brown)" d="M-15 68L-39 86Q0 116 39 86L15 68Z" />
      <path stroke="var(--gold-soft)" strokeWidth="3" d="M-21 76Q0 104 21 76 M-27 79Q0 114 27 79" />
      <path stroke="var(--cream)" strokeDasharray=".1 4" strokeWidth="2.5" d="M-24 77Q0 110 24 77" />
      {[-1, 1].map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path fill="var(--gold-soft)" d="M18 72Q38 70 48 87Q31 86 24 97L17 93Z" />
          <path strokeWidth="2" d="M26 76Q36 77 42 84 M34 80L26 93" />
          <path stroke="var(--cream)" strokeWidth="8" d="M22 76Q22 91 10 101" />
          <path stroke="var(--gold)" strokeWidth="9" strokeDasharray=".1 7" d="M22 76Q22 91 10 101" />
          <path stroke="var(--cream)" strokeWidth="6" strokeDasharray=".1 7" d="M22 76Q22 91 10 101" />
          <path stroke="var(--wine)" strokeWidth="7" d="M18 90l-1 2" />
          <path fill="var(--gold-soft)" d="M15 53Q30 48 25 62L21 69Q31 68 28 63Q34 68 28 74Q18 81 15 68Z" />
          <circle cx="21" cy="59" r="3.2" fill="var(--gold)" />
          <path fill="var(--wine)" d="M23 67l3 5-3 3-3-3Z" />
        </g>
      ))}
      <path fill="var(--gold-soft)" d="M0 94Q14 101 0 110Q-14 101 0 94Z" />
      <circle cy="102" r="3" fill="var(--wine)" stroke="none" />

      <path fill="var(--brown-deep)" d="M-18 48H18L16 68Q14 80 0 84Q-14 80-16 68Z" />
      <g transform="translate(0 61)"><Namam /></g>
      <path stroke="var(--gold-soft)" strokeWidth="1.35" d="M-2 70q2 2 4 0 M-5 74q5 3 10 0" />
      <ellipse cy="80" rx="2.8" ry="1.8" fill="var(--cream)" stroke="none" />

      {/* Tapered jewelled crown and lotus finial. */}
      <path fill="var(--gold-soft)" d="M-20 49L-12 18Q0 7 12 18L20 49Z" />
      <path d="M-14 24Q0 19 14 24 M-16 32Q0 27 16 32 M-18 40Q0 34 18 40 M-7 17L-11 40 M7 17L11 40" />
      <path fill="var(--gold)" d="M0 1Q8 10 0 14Q-8 10 0 1Z" />
      <path strokeWidth="3" d="M-12 18Q0 14 12 18 M-20 44Q0 39 20 44" />
      <path fill="var(--gold-soft)" d="M-21 45Q0 39 21 45L20 52Q0 46-20 52Z" />
      <path strokeWidth="2.8" strokeDasharray=".1 5" d="M-18 48Q0 43 18 48" />
      <path fill="var(--cream)" d="M0 23Q14 35 0 43Q-14 35 0 23Z" />
      <path fill="var(--wine)" stroke="none" d="M0 28Q7 35 0 39Q-7 35 0 28Z" />
    </svg>
  );
}

// The outline of Ananda Nilayam and the Seven Hills above the closing blessing.
export function TempleSkyline() {
  return (
    <svg aria-hidden="true" viewBox="-130 0 260 64" fill="none" stroke="var(--gold-soft)"
      strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <g strokeWidth="1" opacity=".6">
        <path d="M-128 56Q-116 53-109 46T-91 43 M-103 50Q-83 32-76 38T-65 44 M-78 51Q-46 18-37 29L-26 39 M-33 34L-12 20" />
        <path d="M15 24Q33 16 43 31T62 46 M52 40Q70 24 85 43L98 51 M82 39Q93 34 102 44T128 56" />
      </g>
      <path d="M-111 57H111 M-38 61H38 M-26 57V45H26V57 M-29 45L-23 39H23L29 45 M-21 39V34H-8 M8 34H21V39 M-24 34L-18 29H-8 M8 29H18L24 34 M-16 29V24H16V29 M-18 24H18" />
      {/* A small tirunamam set into the central bay, just below the dome. */}
      <path d="M-5 27.5L-4 34Q0 38 4 34L5 27.5 M0 28V33" strokeWidth="1.6" />
      <path d="M-14 24Q-14 14 0 10Q14 14 14 24 M-7 24Q-7 15 0 10Q7 15 7 24 M0 10V2 M-3 9H3" />
      <circle cy="6" r="1.6" fill="var(--gold-soft)" />
      <path d="M-6 57V50Q0 42 6 50V57 M-4 39V36Q0 30 4 36V39" />
      {[-1, 1].map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M12 57V48H19V57 M10 39V34 M16 39V34 M8 29V24 M26 49H67V57 M29 46H68L72 49H67" />
          <path d="M33 46l3-4h8l3 4 M54 46l3-4h4l3 4 M40 42v-3 M59 42v-3 M33 49v8 M43 49v8 M53 49v8 M62 49v8" />
        </g>
      ))}
    </svg>
  );
}
