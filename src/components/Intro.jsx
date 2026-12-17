import { motion, useReducedMotion } from 'framer-motion';
import coverGarland from '../assets/cover-garland.svg';
import coverFlowers from '../assets/cover-flowers.svg';
import { wedding } from '../data.js';
import { Bell, GoldDust } from './Motion.jsx';
import { Divider, MandalaCorner, TempleLine } from './Decor.jsx';
import { VaishnavaSymbols } from './Tirumala.jsx';

const softIn = (delay) => ({ initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 1.2, ease: [0.16, 1, 0.3, 1] } });
const smallCaps = { font: '400 11.5px var(--head)', letterSpacing: '.26em', textTransform: 'uppercase', color: 'var(--gold-text)' };

/* What sits at the top of the card, above the names (one per introStyle). */
function TopOrnament({ style }) {
  const initials = `${wedding.first[0]}${wedding.second[0]}`;
  if (style === 2) {
    return (
      <div className="cover-family">
        <div className="cover-blessing" aria-hidden="true">
          <svg viewBox="46 -3 88 28" width="88" height="28" fill="none" strokeLinejoin="round">
            <VaishnavaSymbols />
          </svg>
        </div>
        <p style={{ ...smallCaps, fontSize: 13, letterSpacing: '.3em', textIndent: '.3em', color: 'var(--brown)' }}>{wedding.host} family</p>
        <p className="cover-invite">invites you to the wedding of</p>
      </div>
    );
  }
  if (style === 3) {
    return (
      <motion.div {...softIn(0.5)} style={{ position: 'absolute', top: 30, left: '50%', marginLeft: -36, width: 72, height: 72, borderRadius: '50%', border: '1px solid var(--gold)', boxShadow: 'inset 0 0 0 4px var(--linen), inset 0 0 0 5px rgba(185,137,63,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
        <span className="names" style={{ fontSize: 30, color: 'var(--brown)' }}>{initials[0]}</span>
        <span style={{ width: 1, height: 26, background: 'var(--gold)' }} />
        <span className="names" style={{ fontSize: 30, color: 'var(--brown)' }}>{initials[1]}</span>
      </motion.div>
    );
  }
  if (style === 4) {
    return <div style={{ position: 'absolute', top: 22, left: 0, right: 0 }}><TempleLine width={118} color="#b9893f" opacity={0.95} /></div>;
  }
  if (style === 5) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, type: 'spring', stiffness: 42, damping: 16 }}
        style={{ position: 'absolute', top: 30, left: '50%', marginLeft: -37, width: 74, height: 74 }}>
        <svg viewBox="0 0 100 100" width="74" height="74" aria-hidden="true">
          <defs>
            <radialGradient id="wax" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#a8323a" /><stop offset=".7" stopColor="#7a1c24" /><stop offset="1" stopColor="#5a1218" /></radialGradient>
          </defs>
          <path d="M50 3 C58 6 62 2 69 8 C76 13 82 11 86 19 C90 27 97 30 96 40 C95 49 100 54 95 63 C90 71 92 78 84 84 C76 90 72 96 62 96 C53 96 48 101 39 96 C30 91 23 93 17 85 C11 77 4 74 5 64 C6 55 0 49 5 40 C10 31 8 23 16 17 C24 11 28 5 37 5 C43 5 45 1 50 3Z" fill="url(#wax)" />
          <circle cx="50" cy="50" r="31" fill="none" stroke="#e2c78e" strokeWidth="1.2" opacity=".85" />
          <circle cx="50" cy="50" r="27" fill="none" stroke="#e2c78e" strokeWidth=".6" strokeDasharray="1.5 3" opacity=".8" />
          <text x="50" y="62" textAnchor="middle" fontFamily="Alex Brush, cursive" fontSize="36" fill="#e2c78e">{wedding.host[0]}</text>
        </svg>
      </motion.div>
    );
  }
  // 1: a short blessing line between two small rules
  return (
    <motion.div {...softIn(0.5)} style={{ position: 'absolute', top: 50, left: 0, right: 0 }}>
      <p style={{ ...smallCaps, letterSpacing: '.16em', fontSize: 11 }}>|| Shri Venkateswara Prasanna ||</p>
      <div style={{ marginTop: 10 }}><Divider width={110} /></div>
    </motion.div>
  );
}

/* The invitation line under the date (one per introStyle). Uses the guest's name when the link has ?to=. */
function InviteLine({ style, guest }) {
  const who = guest ? <span style={{ fontFamily: 'var(--script)', fontSize: 26, color: 'var(--red)' }}>{guest}</span> : 'you';
  if (style === 2) return guest ? <>Dear {who},<br />we look forward to celebrate with you</> : 'We look forward to celebrate with you';
  if (style === 3) return <>With love, the {wedding.host} family<br />invites {who}</>;
  if (style === 4) return <>The {wedding.host} family invites {who}<br />to bless the couple</>;
  if (style === 5) return <>With the blessings of our elders,<br />the {wedding.host} family invites {who}</>;
  return <>The {wedding.host} family invites {who}</>;
}

// Switch this off to restore the original cover bells.
const COVER_GARLANDS = true;

function CoverHanging({ side, opening }) {
  const reduced = useReducedMotion();
  const left = side === 'left';
  const direction = left ? 1 : -1;
  if (!COVER_GARLANDS) {
    return <Bell cover side={side} delay={left ? 0.35 : 0.45} size={0.7} chain={2.5} opening={opening} />;
  }
  return (
    <motion.img
      className="cover-garland" src={coverGarland} alt="" draggable={false}
      width="30" height="188"
      style={{ [side]: '4%', originX: 0.5, originY: 0 }}
      initial={reduced ? false : { opacity: 0, y: -24 }}
      animate={reduced ? {} : {
        opacity: 1, y: 0,
        rotate: opening ? [null, -3 * direction, 1.6 * direction, 0] : [-1.4, 1.4, -1.4],
      }}
      transition={{
        duration: 0.85, delay: left ? 0.12 : 0.2, ease: [0.22, 1, 0.36, 1],
        rotate: opening
          ? { duration: 1.4, ease: 'easeInOut' }
          : { duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: left ? 0 : -2.4 },
      }}
    />
  );
}

// Both halves clip the same rosette so the goldwork meets at the fold.
function LotusSeal() {
  return (
    <svg className="cover-seal" viewBox="-64 -64 128 128" fill="none" stroke="#a7722d" strokeWidth=".85">
      <g className="seal-rim">
        <circle r="53" strokeDasharray="1 3.16" strokeWidth="1.8" />
        {Array.from({ length: 16 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 22.5})`}>
            <path d="M-5-50Q-2-53 0-59Q2-53 5-50" fill="#f1d595" />
            <circle cy="-61" r="1.2" fill="#bc8739" stroke="none" />
          </g>
        ))}
      </g>
      <circle r="50" fill="#fff3d8" strokeWidth="1.6" />
      <circle r="46.8" stroke="#d9b566" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 30 + 15})`}>
          <path d="M0-7Q-16-23 0-43Q16-23 0-7Z" fill="#f6deac" />
          <path d="M0-10Q-8-20 0-34Q8-20 0-10Z" fill="#c79545" stroke="none" />
          <path d="M0-10V-30" stroke="#fff3d6" />
          <circle cx="10.6" cy="-39.6" r="1.65" fill="#af7931" stroke="none" />
        </g>
      ))}
      <circle r="13" fill="#ffefc5" />
      <circle r="10.5" fill="#903327" strokeWidth="1.6" />
      <path d="M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8" stroke="none" fill="#ffe5a8" />
    </svg>
  );
}

function CoverLeaf({ side, opening }) {
  const left = side === 'left';
  return (
    <div className={'cover-leaf ' + side}>
      <div className="cover-paper grain damask">
        <MandalaCorner corner={left ? 'tl' : 'br'} size={170} opacity={0.3} />
        <CoverHanging side={side} opening={opening} />
        <img className="cover-flowers" src={coverFlowers} width="120" height="84" alt="" draggable={false} />
        {opening && <div className="cover-fold"><LotusSeal /></div>}
      </div>
    </div>
  );
}

export default function Intro({ guest, opening, reduced, onOpen, onComplete }) {
  const date = new Date(wedding.start).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <motion.div
      className="intro-scene"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation"
      data-opening={opening}
      initial={false}
      animate={{ opacity: opening ? 0 : 1 }}
      transition={reduced ? { duration: 0.18 } : { delay: 1.92, duration: 0.32 }}
      onAnimationComplete={({ opacity }) => { if (opacity === 0) onComplete(); }}
    >
      <div className="intro-veil">{!reduced && <GoldDust count={34} />}</div>
      <div className="intro-overlay">
        <div className="intro-card">
          <div className="cover-panels" aria-hidden="true">
            <CoverLeaf side="left" opening={opening} />
            <CoverLeaf side="right" opening={opening} />
          </div>
          <div className={wedding.introStyle === 2 ? 'cover-ink family-cover' : 'cover-ink'}>
            <TopOrnament style={wedding.introStyle} />
            <p className="names">{wedding.first}</p>
            <p className="names intro-amp">&amp;</p>
            <p className="names">{wedding.second}</p>
            <div style={{ margin: 'var(--divider-gap)' }}><Divider width={150} /></div>
            <p className="cover-date">{date}</p>
            <p className="cover-greeting muted">
              <InviteLine style={wedding.introStyle} guest={guest} />
            </p>
            <motion.button
              type="button"
              className="btn"
              onClick={opening ? undefined : onOpen}
              aria-disabled={opening}
              whileTap={reduced ? undefined : { scale: 0.95 }}
            >
              Open
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
