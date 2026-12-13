import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { wedding } from '../data.js';
import { Bell, GoldDust, Petals } from './Motion.jsx';
import { Divider, MandalaCorner, TempleLine } from './Decor.jsx';

const ease = [0.65, 0, 0.35, 1];
const softIn = (delay) => ({ initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 1.2, ease: [0.16, 1, 0.3, 1] } });
const smallCaps = { font: '400 11.5px var(--head)', letterSpacing: '.26em', textTransform: 'uppercase', color: 'var(--gold-text)' };

/* What sits at the top of the card, above the names (one per introStyle). */
function TopOrnament({ style }) {
  const initials = `${wedding.first[0]}${wedding.second[0]}`;
  if (style === 2) {
    return (
      <motion.div {...softIn(0.5)} style={{ position: 'absolute', top: 44, left: 0, right: 0 }}>
        <p style={{ ...smallCaps, fontSize: 13, letterSpacing: '.3em', color: 'var(--brown)' }}>The {wedding.host} family</p>
        <p style={{ fontStyle: 'italic', color: 'var(--gold-text)', marginTop: 8, fontSize: 15 }}>invites you to the wedding of</p>
      </motion.div>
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
  if (style === 2) return guest ? <>Dear {who},<br />we look forward to celebrating with you</> : 'We look forward to celebrating with you';
  if (style === 3) return <>With love, the {wedding.host} family<br />invites {who}</>;
  if (style === 4) return <>The {wedding.host} family invites {who}<br />to bless the couple</>;
  if (style === 5) return <>With the blessings of our elders,<br />the {wedding.host} family invites {who}</>;
  return <>The {wedding.host} family invites {who}</>;
}

export default function Intro({ guest, onOpen }) {
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);
  const d = new Date(wedding.start).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' });

  const open = () => {
    if (opening) return;
    setOpening(true);
    onOpen();
    setTimeout(() => setGone(true), 1500);
  };

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          key="intro"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'radial-gradient(120% 80% at 50% 30%, #7a4a33 0%, #4a2a1c 55%, #2e180f 100%)', overflow: 'hidden' }}
        >
          <GoldDust count={34} />
          {opening && <Petals count={26} height={1000} seed={13} zIndex={70} />}

          <motion.div
            className="grain damask"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={opening ? { opacity: 0, scale: 1.35, y: -20 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: opening ? 1.5 : 1.4, ease }}
            style={{ position: 'relative', width: '100%', maxWidth: 350, padding: '120px 34px 40px', textAlign: 'center', borderRadius: 6, boxShadow: '0 40px 80px rgba(0,0,0,.5)', overflow: 'hidden' }}
          >
            <MandalaCorner corner="tl" size={170} opacity={0.3} />
            <MandalaCorner corner="br" size={170} opacity={0.3} />
            <div style={{ position: 'absolute', inset: 8, border: '1px solid rgba(185,137,63,.45)', borderRadius: 3, pointerEvents: 'none' }} />
            <Bell side="left" top={0} delay={0.9} size={0.7} chain={2.5} />
            <Bell side="right" top={0} delay={1.0} size={0.7} chain={2.5} />

            <TopOrnament style={wedding.introStyle} />

            <motion.p className="names" style={{ fontSize: 52 }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1 }}>{wedding.first}</motion.p>
            <motion.p className="names" style={{ fontSize: 34, color: 'var(--gold)', margin: '12px 0' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>&amp;</motion.p>
            <motion.p className="names" style={{ fontSize: 52 }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 1 }}>{wedding.second}</motion.p>
            <div style={{ margin: '18px 0 10px' }}><Divider width={150} /></div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} style={{ font: '400 17px var(--serif)', color: 'var(--brown)' }}>{d}</motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.65 }} className="muted" style={{ marginTop: 8, fontSize: 15, lineHeight: 1.6 }}>
              <InviteLine style={wedding.introStyle} guest={guest} />
            </motion.p>
            <motion.button
              type="button"
              className="btn"
              onClick={open}
              style={{ marginTop: 24 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, boxShadow: ['0 0 0 0 rgba(91,52,35,.45)', '0 0 0 14px rgba(91,52,35,0)'] }}
              transition={{ opacity: { delay: 1.9 }, y: { delay: 1.9 }, boxShadow: { duration: 2.8, repeat: Infinity, delay: 2.2, ease: 'easeOut' } }}
              whileTap={{ scale: 0.94 }}
            >
              Open
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}