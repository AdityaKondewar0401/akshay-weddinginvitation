import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useId, useRef, useState } from 'react';
import { wedding } from '../data.js';
import { usePopup } from '../useBackToClose.js';
import { downloadIcs } from '../ics.js';
import { Bell, GoldDust, Petals, SOFT_EASE, soft, SplitText } from './Motion.jsx';
import { DateBlock, Divider, DrawnMandala, MandalaCorner } from './Decor.jsx';
import VenueTemple from './VenueTemple.jsx';
import FooterTemple from './FooterTemple.jsx';
import { TempleSkyline, VaishnavaSymbols, Venkateswara } from './Tirumala.jsx';
import { Reveal } from './Reveal.jsx';
import garland from '../assets/garland.jpg';
import fire from '../assets/fire.jpg';
import thamboolam from '../assets/thamboolam.jpg';
import diya from '../assets/diya.jpg';
import temple from '../assets/g-temple.jpg';
import g2 from '../assets/g-garland2.jpg';
import petalsImg from '../assets/g-petals.jpg';
import rangoli from '../assets/g-rangoli.jpg';
import necklace from '../assets/g-necklace.jpg';
import sari from '../assets/g-sari.jpg';
import lake from '../assets/g-lake.jpg'; // venue background: draped lawn reception
import sCeremony from '../assets/s-ceremony.jpg';
import sLunch from '../assets/s-lunch.jpg';

const ease = [0.22, 1, 0.36, 1];

// Every image in src/assets, by path, so data.js can name optional photos.
const assetFiles = import.meta.glob('../assets/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });

/* ───────── Save the date ───────── */
// Set to false to restore the original wooden frame and six equal moving strips.
const FEATHER_GARLAND = true;

// Crossfade between blooms in the actual photo, keeping each string intact as it swings.
const strandMasks = [
  'linear-gradient(90deg, black 11%, transparent 19%)',
  'linear-gradient(90deg, transparent 11%, black 19% 34%, transparent 45%)',
  'linear-gradient(90deg, transparent 34%, black 45% 62%, transparent 72%)',
  'linear-gradient(90deg, transparent 62%, black 72%)',
];

export function SaveTheDate({ opened, reduced }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const strips = FEATHER_GARLAND ? strandMasks.length : 6;
  return (
    <header id="home" ref={ref} className="grain section center">
      {opened && !reduced && <Petals count={14} height={1100} seed={5} />}
      <motion.p className="kicker" initial={reduced ? false : { opacity: 0, letterSpacing: '0.6em', textIndent: '0.6em' }} animate={opened ? { opacity: 1, letterSpacing: '0.2em', textIndent: '0.2em' } : {}} transition={{ duration: 1.15, delay: 0.5, ease }}>
        <Venkateswara />
        Wedding ceremony
      </motion.p>
      <div style={{ position: 'relative', marginTop: 22 }}>
        <DrawnMandala side="left" top="calc(50% - 65px)" size={130} opacity={0.6} start={opened} delay={0.4} />
        <DrawnMandala side="right" top="calc(50% - 65px)" size={130} opacity={0.6} start={opened} delay={0.7} />
        <h1 className="names hero-names">
          {reduced ? <span>{wedding.first}</span> : <SplitText text={wedding.first} show={opened} delay={0.62} blur={3} />}
          <motion.span style={{ fontSize: '0.6em', color: 'var(--gold)', display: 'inline-block' }} initial={reduced ? false : { opacity: 0, scale: 0.6, rotate: -12 }} animate={opened ? { opacity: 1, scale: 1, rotate: 0 } : {}} transition={soft(0.95)}>&amp;</motion.span>
          {reduced ? <span>{wedding.second}</span> : <SplitText text={wedding.second} show={opened} delay={0.95} blur={3} />}
        </h1>
      </div>

      {/* Only the photograph is masked. The bells hang in front of the arch. */}
      <motion.div className="garland" style={{ y: reduced ? 0 : imgY }}>
        {opened && <Bell side="left" top={-6} delay={1.24} size={0.8} />}
        {opened && <Bell side="right" top={-6} delay={1.36} size={0.8} />}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={opened || reduced ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.05, delay: 1.15, ease: 'easeInOut' }}
          style={{ clipPath: 'inset(0 0 0 0 round 165px 165px 12px 12px)' }}
          className={FEATHER_GARLAND ? 'garland-art garland-linen' : 'garland-art garland-framed'}
        >
          {/* The same crop fills the seams when two strings swing apart. */}
          <img className="garland-photo" src={garland} alt="" />
          {!reduced && Array.from({ length: strips }, (_, i) => (
            <motion.div key={i} className="garland-strand"
              style={{ originX: 0.5, originY: 0, '--strand-mask': FEATHER_GARLAND ? strandMasks[i] : undefined }}
              animate={{ rotate: [0.9, -0.9, 0.9] }} transition={{ duration: 4 + (i % 3) * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}>
              <img className="garland-photo" src={garland} alt="" style={FEATHER_GARLAND ? undefined : { left: `${-i * 100}%`, width: `${strips * 100}%` }} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </header>
  );
}

/* ───────── Ceremony info ───────── */
export function Ceremony() {
  return (
    <section id="ceremony" className="grain section">
      <Reveal><h2 className="h-section center">Ceremony info</h2></Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 1px minmax(0, 1fr)', columnGap: 'clamp(8px, 5vw - 8px, 14px)', marginTop: 24 }}>
        {wedding.families.map((f, i) => (
          <motion.div key={f.role} initial={{ opacity: 0, x: i ? 20 : -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.9, ease }} style={{ gridColumn: i ? 3 : 1, gridRow: 1, textAlign: 'center' }}>
            <p className="family-role">{f.role}</p>
            <p className="muted" style={{ fontSize: 13, marginTop: 6 }}>{f.title}</p>
            {/* each full name stays on one line; the size eases down on narrow phones so it fits */}
            {f.names.map((n) => <p key={n} style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(11px, 3.6vw, 16px)', lineHeight: 1.5, color: 'var(--brown)', whiteSpace: 'nowrap' }}>{n}</p>)}
            {f.address && <p className="muted" style={{ fontSize: 13, marginTop: 8, lineHeight: 1.5 }}>{f.address}</p>}
          </motion.div>
        ))}
        <motion.span initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} style={{ gridColumn: 2, gridRow: 1, background: 'rgba(91,52,35,.35)', originY: 0 }} />
      </div>

      <div className="card center ceremony-card">
        <MandalaCorner corner="br" size={120} opacity={0.25} />
        <Reveal><p className="kicker" style={{ lineHeight: 1.7 }}>We joyfully announce<br />the wedding of our children</p></Reveal>
        <p className="names" style={{ fontSize: 52, marginTop: 18 }}><SplitText text={wedding.firstFull} inView stagger={0.04} /></p>
        <p className="names" style={{ fontSize: 34, color: 'var(--gold)', margin: '8px 0' }}>&amp;</p>
        <p className="names" style={{ fontSize: 52 }}><SplitText text={wedding.secondFull} inView stagger={0.04} delay={0.4} /></p>
        <div style={{ margin: '18px 0' }}><Divider><VaishnavaSymbols /></Divider></div>
        <Reveal><p style={{ font: '400 22px var(--serif)', color: 'var(--brown)' }}>{wedding.ceremony.title}</p></Reveal>
        <Reveal><p className="muted" style={{ marginTop: 4 }}>{wedding.ceremony.venue}</p></Reveal>
        <Reveal><p className="kicker" style={{ marginTop: 18, color: 'var(--brown)' }}>At {wedding.ceremony.time}</p></Reveal>
        <div style={{ marginTop: 18 }}><DateBlock date={wedding.start} /></div>
      </div>
    </section>
  );
}

/* ───────── The two of us ───────── */
// Switch off to restore the original centered photos and gold-edged frames.
const REFINE_PORTRAITS = true;
const portraitCrops = {
  'Laahari.jpeg': 'portrait-bride',
  'Akshaya.jpeg': 'portrait-groom',
};

// Uses the photo named in data.js if it is in src/assets, otherwise a placeholder.
const personPhoto = (file) => (file ? assetFiles[`../assets/${file}`] : null);

function Portrait({ person, role, delay = 0 }) {
  const photo = personPhoto(person.photo);
  const crop = REFINE_PORTRAITS && photo && portraitCrops[person.photo];
  return (
    <div className="center">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }}
        className={crop ? 'portrait-paper' : undefined} style={{ width: crop ? 'min(250px, 78%)' : 'min(250px, 72%)', margin: '0 auto' }}>
        <motion.div
          variants={{ hidden: { clipPath: 'inset(100% 0 0 0 round 140px 140px 6px 6px)' }, show: { clipPath: 'inset(0% 0 0 0 round 140px 140px 6px 6px)', transition: { duration: 1.3, delay, ease: [0.65, 0, 0.35, 1] } } }}
          className={crop ? `portrait portrait-refined ${crop}` : 'portrait'}
        >
          {photo ? (
            <motion.img src={photo} alt={`${person.name}, the ${role}`} variants={{ hidden: { scale: 1.15 }, show: { scale: 1, transition: { duration: 1.8, delay, ease: 'easeOut' } } }} />
          ) : (
            <div aria-label={`Photo of ${person.name} coming soon`} role="img" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <MandalaCorner corner="br" size={150} opacity={0.18} />
              <MandalaCorner corner="tl" size={110} opacity={0.14} />
              <span className="names" style={{ fontSize: 110, color: 'var(--gold)', opacity: 0.75 }}>{person.name[0]}</span>
              <span style={{ font: '400 11px var(--head)', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--gold-text)', marginTop: 6 }}>Photo coming soon</span>
            </div>
          )}
        </motion.div>
      </motion.div>
      <Reveal delay={0.2}><p className="kicker" style={{ marginTop: 20 }}>The {role}</p></Reveal>
      <Reveal delay={0.3}><p style={{ font: '400 30px var(--serif)', color: 'var(--wine)', marginTop: 6 }}>{person.name}</p></Reveal>
      <Reveal delay={0.4}><p style={{ fontStyle: 'italic', color: 'var(--gold-text)', margin: '6px auto 0', lineHeight: 1.5, maxWidth: 300 }}>{person.line}</p></Reveal>
    </div>
  );
}

export function TwoOfUs() {
  const { couple } = wedding;
  return (
    <section id="couple" className="grain section center">
      <Reveal><p className="kicker">The two of us</p></Reveal>
      <Reveal delay={0.1}><h2 style={{ font: '400 clamp(26px, 8.8vw, 34px)/1.25 var(--serif)', color: 'var(--wine)', marginTop: 10 }}>{wedding.first} &amp; {wedding.second}</h2></Reveal>
      <Reveal delay={0.2}><p className="muted" style={{ margin: '12px auto 0', lineHeight: 1.65, maxWidth: 340 }}>{couple.intro}</p></Reveal>
      <div style={{ margin: '18px 0 24px' }}><Divider width={120} /></div>
      <Portrait person={couple.bride} role="bride" />
      <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '24px 0' }}>
        <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} style={{ flex: 1, height: 1, background: 'rgba(185,137,63,.45)', originX: 1 }} />
        <motion.span initial={{ opacity: 0, scale: 0.6, rotate: -20 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={soft(0.3)}
          className="names" style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid rgba(185,137,63,.6)', display: 'grid', placeItems: 'center', fontSize: 22, color: 'var(--gold)', background: 'var(--cream)' }}>&amp;</motion.span>
        <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} style={{ flex: 1, height: 1, background: 'rgba(185,137,63,.45)', originX: 0 }} />
      </div>
      <Portrait person={couple.groom} role="groom" />
    </section>
  );
}

/* ───────── Photo gallery ───────── */
// Only active photos live directly in gallery/. The archive stays out of the build.
const galleryFiles = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });
const galleryPaths = Object.keys(galleryFiles).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
const western = [
  'kamero-2k-RVP09490.webp',
  'kamero-2k-RVP09568.webp',
  'kamero-2k-DSC06903.webp',
].map(name => `../assets/gallery/${name}`).filter(path => galleryFiles[path]);
const traditional = galleryPaths.filter(path => !western.includes(path));

// Space the Western photos evenly around the loop, using each photo once.
const galleryOrder = western.length
  ? western.flatMap((photo, i) => {
      const start = Math.floor(i * traditional.length / western.length);
      const end = Math.floor((i + 1) * traditional.length / western.length);
      return [photo, ...traditional.slice(start, end)];
    })
  : traditional;
const yourPhotos = galleryOrder
  .map((path, k) => ({ src: galleryFiles[path], alt: `Photo ${k + 1} of ${wedding.first} and ${wedding.second}` }));
const samplePhotos = [
  { src: fire, alt: 'Hands joined before the sacred fire' },
  { src: g2, alt: 'Marigold and jasmine strings' },
  { src: thamboolam, alt: 'The ceremony plate' },
  { src: necklace, alt: 'Gold jewellery' },
  { src: rangoli, alt: 'A rangoli with a diya' },
  { src: sari, alt: 'Silk and gold embroidery' },
  { src: petalsImg, alt: 'Marigolds and rose petals' },
  { src: temple, alt: 'A Kerala temple' },
];
const photos = yourPhotos.length ? yourPhotos : samplePhotos;

export function Gallery() {
  const [i, setI] = useState(0);
  const [lightbox, showLightbox, hideLightbox] = usePopup(); // the phone's back button closes the photo
  const [paused, setPaused] = useState(false);
  const dragged = useRef(false);
  const n = photos.length;
  useEffect(() => {
    if (paused || lightbox) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % n), 3800);
    return () => clearInterval(t);
  }, [paused, lightbox, n]);
  const go = (d) => { setPaused(true); setI((x) => (x + d + n) % n); };
  // where a photo sits relative to the one in front: -1 left, 0 centre, 1 right…
  const offset = (k) => {
    let d = k - i;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  return (
    <section id="gallery" className="section center">
      <Reveal><h2 className="h-section">Photo gallery</h2></Reveal>

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.25}
        onDragStart={() => { setPaused(true); dragged.current = true; }}
        onDragEnd={(e, info) => {
          if (Math.abs(info.offset.x) > 30 || Math.abs(info.velocity.x) > 300) go(info.offset.x < 0 ? 1 : -1);
          setTimeout(() => { dragged.current = false; }, 80); // a swipe is not a tap
        }}
        className="gallery-stage"
      >
        {photos.map((p, k) => {
          const d = offset(k);
          const a = Math.abs(d);
          const visible = a <= 2;
          return (
            <motion.button
              key={p.alt}
              type="button"
              aria-label={d === 0 ? `Open photo ${k + 1}: ${p.alt}` : `Show photo ${k + 1}`}
              tabIndex={a <= 1 ? 0 : -1}
              onClick={() => { if (dragged.current) return; if (d === 0) showLightbox(); else go(d); }}
              initial={false}
              animate={{
                x: `${d * 58}%`,
                scale: d === 0 ? 1 : 1 - a * 0.16,
                rotateY: d * -28,
                filter: `blur(${a * 5}px) brightness(${d === 0 ? 1 : 0.85})`,
                opacity: visible ? (d === 0 ? 1 : 0.8 - (a - 1) * 0.35) : 0,
              }}
              transition={{ type: 'spring', stiffness: 70, damping: 20 }}
              style={{
                padding: 0, border: 0, borderRadius: 22, overflow: 'hidden', background: '#3d2116',
                zIndex: 10 - a, pointerEvents: visible ? 'auto' : 'none', cursor: d === 0 ? 'zoom-in' : 'pointer',
                boxShadow: d === 0 ? '0 22px 36px -22px rgba(61,33,22,.7)' : '0 16px 30px -18px rgba(61,33,22,.5)',
              }}
            >
              <motion.img
                src={p.src}
                alt={p.alt}
                draggable={false}
                animate={{ scale: d === 0 ? [1.12, 1] : 1.12 }}
                transition={{ duration: d === 0 ? 4 : 0.6, ease: 'easeOut' }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
              />
            </motion.button>
          );
        })}
      </motion.div>

      <div className="gallery-caption muted">
        <p style={{ font: '400 13px var(--head)', letterSpacing: '.14em' }}>{i + 1} / {n}</p>
        {!paused && (
          <motion.p aria-hidden="true" animate={{ x: [0, -6, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ fontSize: 13, marginTop: 4 }}>
            ‹ Swipe the photos ›
          </motion.p>
        )}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={hideLightbox}
            style={{ position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(20,10,5,.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            <motion.img initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} src={photos[i].src} alt={photos[i].alt} style={{ maxHeight: '86vh', maxWidth: '100%', borderRadius: 12 }} />
            {/* The click bubbles to the backdrop, which handles Back exactly once. */}
            <button type="button" aria-label="Close photo" style={{ position: 'absolute', top: 16, right: 16, width: 44, height: 44, borderRadius: '50%', border: 0, background: 'rgba(255,255,255,.15)', color: '#fff', fontSize: 22 }}>×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ───────── Wedding venue ───────── */
// The Google Maps pill opens the exact place link if one is given, otherwise a search for the venue.
const mapsLinkFull = wedding.venue.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(wedding.venue.mapsQuery)}`;

// Finds the resort photo named in data.js, if one was added to src/assets.
const venuePhoto = wedding.venue.photo ? assetFiles[`../assets/${wedding.venue.photo}`] : null;

export function WeddingVenue() {
  return (
    <section id="venue" className="section center" style={{ background: 'var(--brown-deep)', color: 'var(--peach)', overflow: 'hidden' }}>
      <motion.img src={lake} alt="" initial={{ scale: 1.2 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 4, ease: 'easeOut' }}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(rgba(61,33,22,.55), rgba(61,33,22,.25) 40%, rgba(61,33,22,.85))' }} />
      <GoldDust count={20} seed={8} />
      <div style={{ position: 'relative' }}>
        <VenueTemple />
        <Reveal><h2 className="h-section" style={{ color: 'var(--gold-soft)' }}>Wedding venue</h2></Reveal>
        <Reveal><p style={{ marginTop: 10, opacity: 0.85 }}>The wedding will take place at</p></Reveal>
        <p className="names" style={{ fontSize: 'clamp(28px, 9.2vw, 42px)', lineHeight: 1.15, color: 'var(--peach)', marginTop: 10 }}><SplitText text={wedding.venue.name} inView stagger={0.04} /></p>
        <Reveal><p style={{ fontSize: 15, lineHeight: 1.6, marginTop: 8, opacity: 0.9 }}>{wedding.venue.lines.map((l) => <span key={l}>{l}<br /></span>)}</p></Reveal>
        {venuePhoto && (
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} style={{ marginTop: 22 }}>
            <motion.img src={venuePhoto} alt={wedding.venue.name}
              variants={{ hidden: { clipPath: 'inset(100% 0 0 0 round 140px 140px 16px 16px)' }, show: { clipPath: 'inset(0% 0 0 0 round 140px 140px 16px 16px)', transition: { duration: 1.4, ease: [0.65, 0, 0.35, 1] } } }}
              style={{ width: '100%', height: 260, objectFit: 'cover', border: '2px solid rgba(226,199,142,.6)', borderRadius: '140px 140px 16px 16px' }} />
          </motion.div>
        )}
        <div style={{ marginTop: 22 }}><DateBlock date={wedding.start} light /></div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 26 }}>
          {wedding.schedule.map((it, k) => (
            <motion.div key={it.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.15, duration: 0.8 }}
              style={{ flex: 1, minWidth: 0, padding: '14px 6px', border: '1px solid rgba(226,199,142,.35)', borderRadius: 14, background: 'rgba(61,33,22,.45)', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)' }}>
              <p style={{ font: '400 11px var(--head)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--gold-soft)', opacity: 0.85 }}>
                {new Date(`${it.date}T12:00:00+05:30`).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short' })}
              </p>
              <p style={{ font: '400 clamp(16px, 5vw, 20px) var(--serif)', color: 'var(--gold-soft)', marginTop: 5, whiteSpace: 'nowrap' }}>{it.time} <span style={{ fontSize: 12, fontFamily: 'var(--head)' }}>{it.ampm}</span></p>
              <p style={{ fontSize: 13.5, marginTop: 4 }}>{it.title}</p>
            </motion.div>
          ))}
        </div>
        {/* one small pill that opens the venue in Google Maps */}
        <motion.a href={mapsLinkFull} target="_blank" rel="noreferrer" aria-label={`Open ${wedding.venue.name} in Google Maps`}
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.8 }} transition={{ duration: 1.2, ease: SOFT_EASE }}
          whileTap={{ scale: 0.97 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 9, marginTop: 26, padding: '10px 20px 10px 12px', borderRadius: 999,
            background: 'var(--peach)', color: 'var(--brown-deep)', border: '1px solid rgba(226,199,142,.8)', boxShadow: '0 10px 22px -10px rgba(0,0,0,.6)',
            font: '400 14px var(--head)', letterSpacing: '.08em', textDecoration: 'none' }}>
          <span aria-hidden="true" style={{ display: 'grid', placeItems: 'center', width: 28, height: 28, borderRadius: '50%', background: 'var(--wine)' }}>
            <svg width="14" height="18" viewBox="0 0 24 32"><path d="M12 31C12 31 2 19 2 11a10 10 0 0 1 20 0c0 8-10 20-10 20z" fill="#fbeee0" /><circle cx="12" cy="11" r="4" fill="#8a1c24" /></svg>
          </span>
          Google Maps
        </motion.a>
      </div>
    </section>
  );
}

/* ───────── Countdown and calendar ───────── */
function Flip({ value, label }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div style={{ position: 'relative', width: '100%', height: 'clamp(60px, 18vw, 70px)', perspective: 400 }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 12, background: 'linear-gradient(#fffaf3 50%, #f3e4d0 50%)', border: '1px solid rgba(185,137,63,.4)', boxShadow: '0 10px 20px -12px rgba(61,33,22,.6)' }} />
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span key={value} initial={{ rotateX: 90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} exit={{ rotateX: -90, opacity: 0 }} transition={{ duration: 0.45, ease }}
            style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', font: '400 34px var(--serif)', color: 'var(--brown)', transformOrigin: '50% 50%' }}>
            {value}
          </motion.span>
        </AnimatePresence>
        <span style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, background: 'rgba(91,52,35,.15)' }} />
      </div>
      <span style={{ font: '400 12px var(--head)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}>{label}</span>
    </div>
  );
}

/* ───────── Calendar card under the countdown (style set by calendarStyle in data.js) ───────── */
const HEART = 'M12 21s-7.5-4.6-9.5-9.1C1 8.4 3.2 5 6.6 5c2 0 3.4 1.1 5.4 3.1C14 6.1 15.4 5 17.4 5 20.8 5 23 8.4 21.5 11.9 19.5 16.4 12 21 12 21z';
const istParts = (date) => {
  const ist = new Date(date.getTime() + 5.5 * 3600 * 1000);
  return { y: ist.getUTCFullYear(), m: ist.getUTCMonth(), d: ist.getUTCDate(), wd: (ist.getUTCDay() + 6) % 7 };
};
const fmt = (y, m, d, opts) => new Date(Date.UTC(y, m, d)).toLocaleDateString('en-IN', { timeZone: 'UTC', ...opts });

function HeartDay({ n, size = 40, nudge = 1.5 }) {
  return (
    <span style={{ position: 'relative', width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
      <motion.svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} style={{ position: 'absolute', inset: 0 }} animate={{ scale: [1, 1.07, 1] }} transition={{ duration: 2.8, ease: 'easeInOut', repeat: Infinity }}>
        <path d={HEART} fill="#8a1c24" />
      </motion.svg>
      <span style={{ position: 'relative', top: nudge, fontWeight: 500, fontSize: size * 0.36 }}>{n}</span>
    </span>
  );
}

const calShell = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 1.2, ease: SOFT_EASE } };
const addBtn = (small) => (
  <button type="button" className="btn btn-ghost" onClick={downloadIcs} style={small ? { marginTop: 14, padding: '9px 18px', fontSize: 12 } : { marginTop: 18 }}>Add to calendar</button>
);

/* The seven days ending on the wedding day, with each day's functions. */
function weekDays() {
  const { y, m, d } = istParts(new Date(wedding.start));
  const end = Date.UTC(y, m, d);
  return Array.from({ length: 7 }, (_, k) => {
    const t = new Date(end - (6 - k) * 86400000);
    const iso = t.toISOString().slice(0, 10);
    return {
      iso, n: t.getUTCDate(),
      wd: t.toLocaleDateString('en-IN', { timeZone: 'UTC', weekday: 'short' }),
      mon: t.toLocaleDateString('en-IN', { timeZone: 'UTC', month: 'short' }),
      events: wedding.schedule.filter((ev) => ev.date === iso),
      isDay: k === 6,
    };
  });
}
const evLine = (evs) => evs.map((ev) => `${ev.title} ${ev.time} ${ev.ampm}`).join(' · ');

function WeekTimeline({ variant }) {
  const days = weekDays();
  const [y0, m0, d0] = [days[0].iso.slice(0, 4), days[0].mon, days[0].n];
  const range = `${d0} ${m0} – ${days[6].n} ${days[6].mon} ${days[6].iso.slice(0, 4)}`;
  const title = (
    <>
      <p style={{ font: '400 12px var(--head)', letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--gold-text)' }}>The wedding week</p>
      <p style={{ font: '400 18px var(--serif)', color: 'var(--brown)', marginTop: 4 }}>{range}</p>
    </>
  );
  const dot = (filled, big) => ({ width: big ? 16 : 10, height: big ? 16 : 10, borderRadius: '50%', background: filled ? (big ? 'var(--wine)' : 'var(--gold)') : 'var(--cream)', border: `1.5px solid ${big ? 'var(--wine)' : 'var(--gold)'}`, position: 'relative', zIndex: 1 });

  // 6: vertical timeline, one row per day
  if (variant === 6) {
    return (
      <motion.div className="card" {...calShell} style={{ marginTop: 30, padding: '18px 18px 20px', textAlign: 'left' }}>
        <div className="center">{title}</div>
        <div style={{ position: 'relative', marginTop: 14 }}>
          <motion.span initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: SOFT_EASE }}
            style={{ position: 'absolute', left: 61, top: 10, bottom: 10, width: 1, background: 'rgba(185,137,63,.55)', originY: 0 }} />
          {days.map((dd, k) => (
            <motion.div key={dd.iso} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + k * 0.1, duration: 0.9, ease: SOFT_EASE }}
              style={{ display: 'flex', alignItems: 'center', gap: 14, minHeight: dd.events.length ? 46 : 30, opacity: 1 }}>
              <span style={{ width: 40, textAlign: 'right', font: '400 12px var(--head)', letterSpacing: '.1em', textTransform: 'uppercase', color: dd.events.length ? 'var(--brown)' : 'var(--ink-soft)', opacity: dd.events.length ? 1 : 0.6 }}>{dd.wd}<br /><span style={{ fontFamily: 'var(--serif)', fontSize: 15, letterSpacing: 0 }}>{dd.n}</span></span>
              <span style={{ width: 16, display: 'flex', justifyContent: 'center' }}>
                {dd.isDay ? <HeartDay n="" size={20} /> : <span style={dot(dd.events.length > 0, false)} />}
              </span>
              <span style={{ flex: 1, fontSize: 13.5, lineHeight: 1.4, color: dd.isDay ? 'var(--wine)' : 'var(--gold-text)' }}>
                {dd.events.length ? dd.events.map((ev) => <span key={ev.title} style={{ display: 'block' }}><b style={{ fontWeight: 500 }}>{ev.title}</b> · {ev.time} {ev.ampm}</span>) : <span style={{ opacity: 0.45 }}>—</span>}
              </span>
            </motion.div>
          ))}
        </div>
        <div className="center">{addBtn(true)}</div>
      </motion.div>
    );
  }

  // 7: seven pills; tap a day to see its functions
  if (variant === 7) return <WeekPills days={days} title={title} />;

  // 8: a progress track that fills as the wedding gets closer
  if (variant === 8) {
    const startT = new Date(`${days[0].iso}T00:00:00+05:30`).getTime();
    const endT = new Date(wedding.start).getTime();
    const prog = Math.min(1, Math.max(0, (Date.now() - startT) / (endT - startT)));
    return (
      <motion.div className="card" {...calShell} style={{ marginTop: 30, padding: '18px 14px 20px' }}>
        {title}
        <div style={{ position: 'relative', margin: '22px 10px 0', height: 8, borderRadius: 99, background: 'rgba(185,137,63,.18)' }}>
          <motion.div initial={{ width: 0 }} whileInView={{ width: `${Math.max(prog * 100, 2)}%` }} viewport={{ once: true }} transition={{ duration: 1.8, ease: SOFT_EASE }}
            style={{ height: '100%', borderRadius: 99, background: 'linear-gradient(90deg, var(--gold-soft), var(--gold))' }} />
          {days.map((dd, k) => (
            <span key={dd.iso} style={{ position: 'absolute', top: '50%', left: `${(k / 6) * 100}%`, transform: 'translate(-50%,-50%)' }}>
              {dd.isDay ? <HeartDay n="" size={24} /> : <span style={{ display: 'block', ...dot(dd.events.length > 0, false) }} />}
            </span>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0,1fr))', marginTop: 14 }}>
          {days.map((dd) => (
            <div key={dd.iso} style={{ font: '400 11px var(--head)', color: dd.events.length ? 'var(--brown)' : 'var(--ink-soft)', opacity: dd.events.length ? 1 : 0.6 }}>
              {dd.wd}<br /><span style={{ fontFamily: 'var(--serif)', fontSize: 15 }}>{dd.n}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 14, textAlign: 'left' }}>
          {days.filter((dd) => dd.events.length).map((dd) => (
            <div key={dd.iso} style={{ flex: 1, borderLeft: `2px solid ${dd.isDay ? 'var(--wine)' : 'var(--gold)'}`, paddingLeft: 8 }}>
              <p style={{ font: '400 11px var(--head)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--gold-text)' }}>{dd.wd} {dd.n} {dd.mon}</p>
              {dd.events.map((ev) => <p key={ev.title} style={{ fontSize: 13, color: 'var(--brown)', marginTop: 2 }}>{ev.title} · {ev.time} {ev.ampm}</p>)}
            </div>
          ))}
        </div>
        {addBtn(true)}
      </motion.div>
    );
  }

  // 5: horizontal timeline, dots on a line, functions under their days
  return (
    <motion.div className="card" {...calShell} style={{ marginTop: 30, padding: '18px 10px 20px' }}>
      {title}
      <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0,1fr))', marginTop: 16 }}>
        <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: SOFT_EASE }}
          style={{ position: 'absolute', left: '7%', right: '7%', top: 37, height: 1, background: 'rgba(185,137,63,.6)', originX: 0 }} />
        {days.map((dd, k) => (
          <motion.div key={dd.iso} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + k * 0.12, duration: 0.9, ease: SOFT_EASE }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ font: '400 11px var(--head)', color: 'var(--gold)', height: 16 }}>{dd.wd}</span>
            <span style={{ font: '400 14px var(--serif)', color: dd.events.length ? 'var(--brown)' : 'var(--ink-soft)', height: 18 }}>{dd.n}</span>
            <span style={{ height: 26, display: 'flex', alignItems: 'center' }}>{dd.isDay ? <HeartDay n="" size={24} /> : <span style={dot(dd.events.length > 0, false)} />}</span>
            <span style={{ fontSize: 10.5, lineHeight: 1.3, color: dd.isDay ? 'var(--wine)' : 'var(--gold-text)', marginTop: 4, minHeight: 28 }}>
              {dd.events.map((ev) => <span key={ev.title} style={{ display: 'block' }}>{ev.title}<br />{ev.time} {ev.ampm}</span>)}
            </span>
          </motion.div>
        ))}
      </div>
      {addBtn(true)}
    </motion.div>
  );
}

function WeekPills({ days, title }) {
  const firstWithEvents = days.findIndex((dd) => dd.isDay);
  const [sel, setSel] = useState(firstWithEvents);
  const cur = days[sel];
  return (
    <motion.div className="card" {...calShell} style={{ marginTop: 30, padding: '18px 10px 20px' }}>
      {title}
      <div style={{ display: 'flex', gap: 5, marginTop: 14, justifyContent: 'center' }}>
        {days.map((dd, k) => {
          const on = k === sel; const has = dd.events.length > 0;
          return (
            <motion.button key={dd.iso} type="button" onClick={() => setSel(k)} whileTap={{ scale: 0.95 }} aria-pressed={on} aria-label={`${dd.wd} ${dd.n} ${dd.mon}${has ? ': ' + evLine(dd.events) : ''}`}
              style={{ flex: 1, minWidth: 0, padding: '8px 0 9px', borderRadius: 999, cursor: 'pointer', border: `1px solid ${has ? 'var(--gold)' : 'rgba(185,137,63,.3)'}`,
                background: on ? (dd.isDay ? 'var(--wine)' : 'var(--brown)') : has ? 'rgba(226,199,142,.25)' : 'transparent', color: on ? 'var(--peach)' : has ? 'var(--brown)' : 'var(--ink-soft)', transition: 'background .5s, color .5s' }}>
              <span style={{ display: 'block', font: '400 10px var(--head)', letterSpacing: '.06em', textTransform: 'uppercase' }}>{dd.wd.slice(0, 2)}</span>
              <span style={{ display: 'block', font: '400 15px var(--serif)', marginTop: 2 }}>{dd.n}</span>
              <span style={{ display: 'block', width: 4, height: 4, borderRadius: '50%', margin: '4px auto 0', background: has ? (on ? 'var(--peach)' : 'var(--gold)') : 'transparent' }} />
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={cur.iso} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.5, ease: SOFT_EASE }} style={{ marginTop: 14, minHeight: 44 }}>
          <p style={{ font: '400 12px var(--head)', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--gold-text)' }}>{cur.wd}, {cur.n} {cur.mon}</p>
          {cur.events.length
            ? cur.events.map((ev) => <p key={ev.title} style={{ font: '400 16px var(--serif)', color: cur.isDay ? 'var(--wine)' : 'var(--brown)', marginTop: 4 }}>{ev.title} · {ev.time} {ev.ampm}</p>)
            : <p className="muted" style={{ fontSize: 14, marginTop: 4 }}>Getting ready for the big day</p>}
        </motion.div>
      </AnimatePresence>
      {addBtn(true)}
    </motion.div>
  );
}

/* ───────── The wedding week as illustrated art (calendarStyle 9–12) ───────── */
const weekTitle = (days, light) => (
  <>
    <p style={{ font: '400 12px var(--head)', letterSpacing: '.22em', textTransform: 'uppercase', color: light ? 'var(--gold-soft)' : 'var(--gold-text)' }}>The wedding week</p>
    <p style={{ font: '400 18px var(--serif)', color: light ? 'var(--peach)' : 'var(--brown)', marginTop: 4 }}>
      {days[0].n} {days[0].mon} – {days[6].n} {days[6].mon} {days[6].iso.slice(0, 4)}
    </p>
  </>
);
function EventSummary({ days, light }) {
  return (
    <div style={{ display: 'flex', gap: 'clamp(8px, 3vw, 12px)', marginTop: 18, textAlign: 'left' }}>
      {days.filter((dd) => dd.events.length).map((dd) => (
        <div key={dd.iso} style={{ flex: 1, borderLeft: `2px solid ${dd.isDay ? (light ? '#e2c78e' : 'var(--wine)') : 'var(--gold)'}`, paddingLeft: 'clamp(6px, 2vw, 9px)' }}>
          <p style={{ font: '400 11px var(--head)', letterSpacing: '.16em', textTransform: 'uppercase', color: light ? 'var(--gold-soft)' : 'var(--gold-text)' }}>{dd.wd} {dd.n} {dd.mon}</p>
          {dd.events.map((ev) => <p key={ev.title} style={{ fontSize: 'clamp(12px, 3.65vw, 13.5px)', color: light ? 'var(--peach)' : 'var(--brown)', marginTop: 3 }}>{ev.title} <span style={{ whiteSpace: 'nowrap' }}>· {ev.time} {ev.ampm}</span></p>)}
        </div>
      ))}
    </div>
  );
}

function Diya({ size = 1, big, wedding: isWedding, delay }) {
  const id = useId();
  return (
    <svg viewBox="0 0 40 52" width={34 * size} height={44 * size} style={{ overflow: 'visible', display: 'block', maxWidth: big ? '90%' : '76%', height: 'auto' }} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-clay`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c86a36" /><stop offset="1" stopColor="#7a3315" /></linearGradient>
        <radialGradient id={`${id}-flameG`} cx="50%" cy="70%" r="60%"><stop offset="0" stopColor="#fff4c2" /><stop offset=".45" stopColor="#ffc247" /><stop offset="1" stopColor="#e8731c" /></radialGradient>
        <radialGradient id={`${id}-glowG`}><stop offset="0" stopColor={isWedding ? 'rgba(255,170,120,.75)' : 'rgba(255,200,90,.6)'} /><stop offset="1" stopColor="rgba(255,190,80,0)" /></radialGradient>
      </defs>
      <motion.circle cx="20" cy="20" r={big ? 22 : 15} fill={`url(#${id}-glowG)`} initial={{ opacity: 0, scale: 0.3 }} whileInView={{ opacity: [0, 1, 0.75, 1], scale: 1 }} viewport={{ once: true }}
        transition={{ delay, duration: 1.6 }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
      <motion.path d="M20 6 C26 14 26 22 20 28 C14 22 14 14 20 6Z" fill={`url(#${id}-flameG)`}
        initial={{ scaleY: 0, opacity: 0 }} whileInView={{ scaleY: [0, 1.1, 0.92, 1], opacity: 1 }} viewport={{ once: true }} transition={{ delay, duration: 1.2 }}
        style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}>
      </motion.path>
      <motion.path d="M20 6 C26 14 26 22 20 28 C14 22 14 14 20 6Z" fill={`url(#${id}-flameG)`} opacity="0"
        animate={{ opacity: [0, 0.35, 0], scaleY: [1, 1.12, 1] }} transition={{ delay: delay + 1.2, duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }} />
      <path d="M2 30 Q20 52 38 30 Q30 34 20 34 Q10 34 2 30Z" fill={`url(#${id}-clay)`} />
      <path d="M2 30 Q20 36 38 30" fill="none" stroke="#e9a36a" strokeWidth="1" opacity=".7" />
      <path d="M37 30 Q44 27 42 22" fill="none" stroke="#a24a1f" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Marigold({ r = 8 }) {
  return (
    <g>
      {Array.from({ length: 8 }, (_, k) => {
        const a = (k / 8) * Math.PI * 2;
        return <circle key={k} cx={Math.cos(a) * r * 0.62} cy={Math.sin(a) * r * 0.62} r={r * 0.5} fill={k % 2 ? '#f39a1e' : '#e8780f'} />;
      })}
      <circle r={r * 0.5} fill="#ffb53d" />
      <circle r={r * 0.22} fill="#c45a0b" />
    </g>
  );
}

function LotusWeek({ days }) {
  const [sel, setSel] = useState(6);
  const cur = days[sel];
  const cx = 160, cy = 172, L = 118;
  return (
    <>
      <svg viewBox="0 0 320 196" width="100%" style={{ display: 'block', marginTop: 6, overflow: 'visible' }} role="group" aria-label="The wedding week as a lotus; tap a petal">
        {days.map((dd, k) => {
          const ang = -180 + (k + 0.5) * (180 / 7);
          const has = dd.events.length > 0; const on = k === sel;
          const fill = dd.isDay ? '#8a1c24' : has ? '#f1d9a4' : '#fffaf3';
          const rad = (ang * Math.PI) / 180;
          const tx = cx + Math.cos(rad) * (L + 4), ty = cy + Math.sin(rad) * (L + 4);
          return (
            <g key={dd.iso} style={{ cursor: 'pointer' }} onClick={() => setSel(k)} role="button" aria-label={`${dd.wd} ${dd.n} ${dd.mon}`}>
              <motion.g initial={{ rotate: -90 - ang, opacity: 0 }} whileInView={{ rotate: 0, opacity: 1 }} viewport={{ once: true }}
                transition={{ delay: 0.2 + k * 0.12, duration: 1.6, ease: SOFT_EASE }} style={{ originX: `${cx}px`, originY: `${cy}px` }}>
                <g transform={`rotate(${ang + 90} ${cx} ${cy})`}>
                  <path d={`M${cx} ${cy} C${cx - 26} ${cy - 40} ${cx - 20} ${cy - L + 18} ${cx} ${cy - L} C${cx + 20} ${cy - L + 18} ${cx + 26} ${cy - 40} ${cx} ${cy}Z`}
                    fill={fill} stroke={on ? '#8a1c24' : '#b9893f'} strokeWidth={on ? 1.8 : 1} />
                  <path d={`M${cx} ${cy - 10} C${cx - 6} ${cy - 48} ${cx - 4} ${cy - L + 30} ${cx} ${cy - L + 16}`} fill="none" stroke={dd.isDay ? '#e2c78e' : '#d8b878'} strokeWidth=".8" opacity=".8" />
                </g>
              </motion.g>
              <motion.text initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 + k * 0.08 }}
                x={tx} y={ty} textAnchor="middle" dominantBaseline="middle" fontFamily="Prata, serif" fontSize="13" fill={dd.isDay ? '#8a1c24' : has ? '#5b3423' : '#9a8470'}>{dd.n}</motion.text>
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r="14" fill="#fffaf3" stroke="#b9893f" />
        <circle cx={cx} cy={cy} r="5" fill="#b9893f" />
      </svg>
      <AnimatePresence mode="wait">
        <motion.div key={cur.iso} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.5, ease: SOFT_EASE }} style={{ marginTop: 10, minHeight: 46 }}>
          <p style={{ font: '400 12px var(--head)', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--gold-text)' }}>{cur.wd}, {cur.n} {cur.mon}</p>
          {cur.events.length
            ? cur.events.map((ev) => <p key={ev.title} style={{ font: '400 16px var(--serif)', color: cur.isDay ? 'var(--wine)' : 'var(--brown)', marginTop: 3 }}>{ev.title} · {ev.time} {ev.ampm}</p>)
            : <p className="muted" style={{ fontSize: 14, marginTop: 3 }}>Getting ready for the big day</p>}
        </motion.div>
      </AnimatePresence>
      <p className="muted" style={{ fontSize: 12, marginTop: 2 }}>Tap a petal to see the day</p>
    </>
  );
}

function WeekArt({ variant }) {
  const days = weekDays();

  // 9: a row of diyas that light up one by one
  if (variant === 9) {
    return (
      <motion.div {...calShell} style={{ marginTop: 26, padding: '24px clamp(10px, 4vw - 3px, 16px)', borderRadius: 22, background: 'radial-gradient(120% 90% at 50% 0%, #5b3423, #2e180f)', boxShadow: '0 22px 40px -24px rgba(0,0,0,.7)', color: 'var(--peach)' }}>
        {weekTitle(days, true)}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0,1fr))', alignItems: 'end', marginTop: 14 }}>
          {days.map((dd, k) => {
            const has = dd.events.length > 0;
            return (
              <div key={dd.iso} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Diya size={dd.isDay ? 1.35 : has ? 1.15 : 0.9} big={has} wedding={dd.isDay} delay={0.3 + k * 0.28} />
                <span style={{ font: '400 10.5px var(--head)', letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--gold-soft)', marginTop: 6 }}>{dd.wd}</span>
                <span style={{ font: `400 ${has ? 17 : 14}px/22px var(--serif)`, color: dd.isDay ? '#ffd9a8' : has ? 'var(--peach)' : 'rgba(251,238,224,.6)' }}>{dd.n}</span>
              </div>
            );
          })}
        </div>
        <EventSummary days={days} light />
        <button type="button" className="btn" onClick={downloadIcs} style={{ marginTop: 20, padding: '9px 18px', fontSize: 12, background: 'var(--gold-soft)', color: 'var(--brown-deep)' }}>Add to calendar</button>
      </motion.div>
    );
  }

  // 10: a marigold toran (door garland); each day hangs from it
  if (variant === 10) {
    const W = 330; const step = (W - 30) / 6;
    const xs = days.map((_, k) => 15 + k * step);
    let rope = `M0 12 `;
    xs.forEach((x, k) => { if (k) rope += `Q ${x - step / 2} 30 ${x} 12 `; });
    rope += `Q ${W - 7} 22 ${W} 12`;
    return (
      <motion.div className="card" {...calShell} style={{ marginTop: 30, padding: '18px 10px 20px', overflow: 'hidden' }}>
        {weekTitle(days)}
        <svg viewBox={`0 0 ${W} 200`} width="100%" style={{ display: 'block', marginTop: 8, overflow: 'visible' }} aria-hidden="true">
          <motion.path d={`M0 12 Q ${15 - 8} 26 15 12 ` + rope.slice(6)} fill="none" stroke="#b9893f" strokeWidth="2.2" strokeLinecap="round"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: SOFT_EASE }} />
          {/* mango leaves along the rope */}
          {xs.slice(0, 6).map((x, k) => (
            <motion.g key={`l${k}`} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 + k * 0.1 }}>
              {[-9, 0, 9].map((dx, j) => (
                <path key={j} d={`M${x + step / 2 + dx} ${24 - Math.abs(dx) * 0.3} q-5 12 0 22 q5 -10 0 -22Z`} fill={j === 1 ? '#5f7d3a' : '#7a9a4a'} transform={`rotate(${dx * 1.6} ${x + step / 2 + dx} ${24 - Math.abs(dx) * 0.3})`} />
              ))}
            </motion.g>
          ))}
          {days.map((dd, k) => {
            const has = dd.events.length > 0; const len = dd.isDay ? 92 : has ? 74 : 50; const x = xs[k];
            return (
              <motion.g key={dd.iso} initial={{ opacity: 0, y: -14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 + k * 0.14, duration: 1, ease: SOFT_EASE }}>
                <motion.g animate={{ rotate: [-3, 3, -3] }} transition={{ duration: 3.4 + (k % 3) * 0.5, repeat: Infinity, ease: 'easeInOut', delay: k * 0.3 }} style={{ originX: `${x}px`, originY: '12px' }}>
                  <line x1={x} y1="12" x2={x} y2={12 + len} stroke="#c9a24f" strokeWidth="1" strokeDasharray={has ? '0' : '2 3'} />
                  {Array.from({ length: Math.floor(len / 22) }, (_, j) => <circle key={j} cx={x} cy={22 + j * 20} r="3.2" fill={j % 2 ? '#f39a1e' : '#fff3d6'} />)}
                  <g transform={`translate(${x} ${12 + len})`}>
                    {dd.isDay
                      ? <g transform="translate(-14 -12) scale(1.17)"><path d={HEART} fill="#8a1c24" /></g>
                      : <Marigold r={has ? 10 : 7} />}
                  </g>
                </motion.g>
                <text x={x} y={12 + len + (dd.isDay ? 26 : 22)} textAnchor="middle" fontFamily="Marcellus, serif" fontSize="9" letterSpacing="1" fill="#9a7330">{dd.wd.toUpperCase()}</text>
                <text x={x} y={12 + len + (dd.isDay ? 40 : 36)} textAnchor="middle" fontFamily="Prata, serif" fontSize={has ? 15 : 12} fill={dd.isDay ? '#8a1c24' : has ? '#5b3423' : '#9a8470'}>{dd.n}</text>
              </motion.g>
            );
          })}
        </svg>
        <EventSummary days={days} />
        {addBtn(true)}
      </motion.div>
    );
  }

  // 11: the seven hills of Tirumala, one per day, with the temple on the seventh
  if (variant === 11) {
    const W = 330, base = 158;
    const hills = days.map((dd, k) => ({ x: 26 + k * 46.3, peak: 128 - k * 11 - (dd.events.length ? 4 : 0) }));
    const trail = hills.map((h, k) => `${k ? 'L' : 'M'}${h.x} ${h.peak - 6}`).join(' ');
    return (
      <motion.div className="card" {...calShell} style={{ marginTop: 30, padding: '18px 10px 20px' }}>
        {weekTitle(days)}
        <p style={{ fontStyle: 'italic', color: 'var(--gold-text)', fontSize: 13.5, marginTop: 4 }}>Seven days, like the seven hills of Tirumala</p>
        <svg viewBox={`0 0 ${W} 200`} width="100%" style={{ display: 'block', marginTop: 6, overflow: 'visible' }} aria-hidden="true">
          <defs>
            <linearGradient id="hillG" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ecd3a2" /><stop offset="1" stopColor="#f8ecd6" /></linearGradient>
            <linearGradient id="hillW" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e2b97a" /><stop offset="1" stopColor="#f6e2c2" /></linearGradient>
          </defs>
          {hills.map((h, k) => (
            <motion.path key={k} d={`M${h.x - 40} ${base} C${h.x - 20} ${h.peak} ${h.x + 20} ${h.peak} ${h.x + 40} ${base}Z`}
              fill={k === 6 ? 'url(#hillW)' : 'url(#hillG)'} stroke="#c9a24f" strokeWidth=".9" opacity={0.55 + k * 0.065}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 0.55 + k * 0.065, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + k * 0.12, duration: 1.2, ease: SOFT_EASE }} />
          ))}
          <line x1="0" y1={base} x2={W} y2={base} stroke="#c9a24f" strokeWidth="1" />
          <motion.path d={trail} fill="none" stroke="#8a1c24" strokeWidth="1.3" strokeDasharray="2 4" strokeLinecap="round"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 1, duration: 2.4, ease: 'easeInOut' }} />
          {hills.map((h, k) => {
            const dd = days[k]; const has = dd.events.length > 0;
            return (
              <motion.g key={`m${k}`} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 + k * 0.32 }}>
                {k === 6 ? (
                  <g transform={`translate(${h.x} ${h.peak - 8})`} stroke="#8a5a1c" strokeWidth=".9" fill="#f6e2b0">
                    <path d="M-11 0 V-8 H11 V0Z" /><path d="M-9 -8 L-7 -15 H7 L9 -8Z" /><path d="M-7 -15 L-5 -21 H5 L7 -15Z" /><path d="M-5 -21 Q0 -29 5 -21Z" />
                    <path d="M0 -29 V-33" /><path d="M-3 0 V-5 Q0 -8 3 -5 V0" fill="none" />
                  </g>
                ) : has ? (
                  <g transform={`translate(${h.x} ${h.peak - 6})`}><line x1="0" y1="0" x2="0" y2="-20" stroke="#8a5a1c" strokeWidth="1" /><path d="M0 -20 h12 l-3 4 l3 4 h-12Z" fill="#e8780f" /></g>
                ) : (
                  <circle cx={h.x} cy={h.peak - 6} r="2.6" fill="#c9a24f" />
                )}
                <text x={h.x} y={base + 16} textAnchor="middle" fontFamily="Marcellus, serif" fontSize="9" letterSpacing="1" fill="#9a7330">{dd.wd.toUpperCase()}</text>
                <text x={h.x} y={base + 32} textAnchor="middle" fontFamily="Prata, serif" fontSize={has ? 15 : 12} fill={dd.isDay ? '#8a1c24' : has ? '#5b3423' : '#9a8470'}>{dd.n}</text>
              </motion.g>
            );
          })}
          <motion.g initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 3.4, type: 'spring', stiffness: 42, damping: 16 }}
            style={{ originX: `${hills[6].x + 22}px`, originY: `${hills[6].peak - 34}px` }}>
            <g transform={`translate(${hills[6].x + 10} ${hills[6].peak - 46})`}><path d={HEART} fill="#8a1c24" transform="scale(1)" /></g>
          </motion.g>
        </svg>
        <EventSummary days={days} />
        {addBtn(true)}
      </motion.div>
    );
  }

  // 12: a lotus whose seven petals bloom open, one per day
  return (
    <motion.div className="card" {...calShell} style={{ marginTop: 30, padding: '18px 12px 20px' }}>
      {weekTitle(days)}
      <LotusWeek days={days} />
      {addBtn(true)}
    </motion.div>
  );
}

function CalendarCard() {
  const style = wedding.calendarStyle ?? 1;
  if (style === 0) return null;

  const { y, m, d: day, wd } = istParts(new Date(wedding.start));

  // 9–12: the final week, as illustrated art
  if (style >= 9 && style <= 12) return <WeekArt variant={style} />;

  // 5–8: the final week before the wedding, as a timeline
  if (style >= 5 && style <= 8) return <WeekTimeline variant={style} />;

  // 2: just the wedding week, one row
  if (style === 2) {
    const monday = new Date(Date.UTC(y, m, day - wd));
    const week = Array.from({ length: 7 }, (_, k) => new Date(monday.getTime() + k * 86400000));
    const eventDays = new Set(wedding.schedule.map((ev) => Number(ev.date.slice(8, 10))));
    const label = `${fmt(week[0].getUTCFullYear(), week[0].getUTCMonth(), week[0].getUTCDate(), { day: 'numeric', month: 'short' })} – ${fmt(week[6].getUTCFullYear(), week[6].getUTCMonth(), week[6].getUTCDate(), { day: 'numeric', month: 'short', year: 'numeric' })}`;
    return (
      <motion.div className="card" {...calShell} style={{ marginTop: 30, padding: '18px 12px 20px' }}>
        <p style={{ font: '400 12px var(--head)', letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--gold-text)' }}>The wedding week</p>
        <p style={{ font: '400 18px var(--serif)', color: 'var(--brown)', marginTop: 4 }}>{label}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0,1fr))', marginTop: 12 }}>
          {week.map((dt, k) => {
            const n = dt.getUTCDate(); const isDay = n === day && dt.getUTCMonth() === m;
            const hasEvent = dt.getUTCMonth() === m && eventDays.has(n) && !isDay;
            return (
              <div key={k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <span style={{ font: '400 11px var(--head)', color: 'var(--gold)' }}>{['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'][k]}</span>
                <span style={{ height: 38, display: 'flex', alignItems: 'center' }}>{isDay ? <HeartDay n={n} size={38} /> : <span style={{ fontWeight: 300, color: 'var(--ink)' }}>{n}</span>}</span>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: hasEvent ? 'var(--gold)' : 'transparent' }} />
              </div>
            );
          })}
        </div>
        {addBtn(true)}
      </motion.div>
    );
  }

  // 3: a single date line, no grid
  if (style === 3) {
    return (
      <motion.div className="card" {...calShell} style={{ marginTop: 30, padding: '18px 16px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
          <span style={{ font: '400 13px var(--head)', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--brown)' }}>{fmt(y, m, day, { weekday: 'long' })}</span>
          <HeartDay n={day} size={54} />
          <span style={{ font: '400 13px var(--head)', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--brown)', textAlign: 'left', lineHeight: 1.5 }}>{fmt(y, m, day, { month: 'long' })}<br />{y}</span>
        </div>
        {addBtn(true)}
      </motion.div>
    );
  }

  // 4: one tile per day of functions
  if (style === 4) {
    const days = [...new Set(wedding.schedule.map((ev) => ev.date))];
    return (
      <motion.div {...calShell} style={{ marginTop: 30 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          {days.map((iso) => {
            const [yy, mm, dd] = iso.split('-').map(Number);
            const isDay = dd === day && mm - 1 === m;
            const evs = wedding.schedule.filter((ev) => ev.date === iso);
            return (
              <div key={iso} className="card" style={{ flex: 1, padding: '14px 8px', ...(isDay ? { borderColor: '#c9a24f', boxShadow: '0 16px 30px -20px rgba(138,28,36,.6)' } : {}) }}>
                <p style={{ font: '400 11px var(--head)', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--gold-text)' }}>{fmt(yy, mm - 1, dd, { weekday: 'short' })}</p>
                <div style={{ height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {isDay ? <HeartDay n={dd} size={48} /> : <span style={{ font: '400 34px var(--serif)', color: 'var(--brown)' }}>{dd}</span>}
                </div>
                <p style={{ font: '400 11px var(--head)', letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--brown)' }}>{fmt(yy, mm - 1, dd, { month: 'short' })}</p>
                <p style={{ fontSize: 12.5, color: 'var(--gold-text)', marginTop: 6, lineHeight: 1.45 }}>{evs.map((ev) => ev.title).join(' · ')}</p>
              </div>
            );
          })}
        </div>
        {addBtn(true)}
      </motion.div>
    );
  }

  // 1: the full month, compact
  const first = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: total }, (_, k) => k + 1)];
  return (
    <motion.div className="card" {...calShell} style={{ marginTop: 30, padding: '16px 14px 18px' }}>
      <p style={{ font: '400 17px var(--serif)', color: 'var(--brown)' }}>{fmt(y, m, 1, { month: 'long', year: 'numeric' })}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0,1fr))', rowGap: 0, marginTop: 8, fontSize: 12.5 }}>
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((w, k) => <span key={k} style={{ font: '400 11px var(--head)', color: 'var(--gold)', padding: '2px 0 4px' }}>{w}</span>)}
        {cells.map((c, k) => (
          <span key={k} style={{ height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)', fontWeight: 300 }}>
            {c === day ? <HeartDay n={c} size={28} nudge={1} /> : (c ?? '')}
          </span>
        ))}
      </div>
      {addBtn(true)}
    </motion.div>
  );
}

export function Countdown() {
  const target = new Date(wedding.start);
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  let s = Math.max(0, Math.floor((target - now) / 1000));
  const days = Math.floor(s / 86400); s -= days * 86400;
  const hours = Math.floor(s / 3600); s -= hours * 3600;
  const mins = Math.floor(s / 60); const secs = s - mins * 60;
  const p = (n) => String(n).padStart(2, '0');

  return (
    <section id="countdown" className="grain section center">
      <Reveal><h2 className="h-section">Countdown</h2></Reveal>
      <div role="timer" aria-label={`${days} days, ${hours} hours, ${mins} minutes to go`} style={{ display: 'flex', gap: 10, marginTop: 24 }}>
        <Flip value={String(days)} label="Days" />
        <Flip value={p(hours)} label="Hours" />
        <Flip value={p(mins)} label="Min" />
        <Flip value={p(secs)} label="Sec" />
      </div>

      <CalendarCard />
    </section>
  );
}

/* ───────── Wedding day schedule ───────── */
const dayLabel = (iso) => new Date(`${iso}T12:00:00+05:30`).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long' });

function DayHeading({ date }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'center' }}>
      <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease }} style={{ flex: 1, maxWidth: 46, height: 1, background: 'var(--gold)', originX: 1 }} />
      <Reveal><p style={{ font: '400 clamp(12px, 3.7vw, 15px)/1.4 var(--head)', letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--wine)' }}>{dayLabel(date)}</p></Reveal>
      <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease }} style={{ flex: 1, maxWidth: 46, height: 1, background: 'var(--gold)', originX: 0 }} />
    </div>
  );
}

const cardShell = {
  position: 'relative',
  background: 'linear-gradient(160deg, #fff8ec 0%, #f8ead2 100%)',
  border: '1.5px solid #c9a24f',
  borderRadius: 22,
  boxShadow: '0 22px 40px -26px rgba(91,52,35,.65)',
};
const innerRule = { position: 'absolute', inset: 7, border: '1px solid rgba(201,162,79,.55)', borderRadius: 16, pointerEvents: 'none' };

function Time({ time, ampm, size = 30 }) {
  return (
    <p style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
      <span style={{ font: `400 ${size}px/1 var(--serif)`, color: 'var(--wine)' }}>{time}</span>
      <span style={{ font: '400 16px var(--head)', letterSpacing: '.14em', color: 'var(--wine)' }}>{ampm}</span>
    </p>
  );
}

function FeatureCard({ ev }) {
  return (
    <motion.article initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1, ease }} style={{ ...cardShell, overflow: 'hidden' }}>
      <div style={{ position: 'relative', height: 190, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(#000 55%, transparent)', maskImage: 'linear-gradient(#000 55%, transparent)' }}>
        <motion.img src={sCeremony} alt="Hands joined before the sacred fire" initial={{ scale: 1.2 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 3, ease: 'easeOut' }}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%' }} />
      </div>
      <Petals count={6} height={260} seed={77} />
      <div style={{ position: 'relative', padding: '0 var(--card-inset) 24px', marginTop: -14, zIndex: 4 }}>
        <motion.p initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: 'flex', alignItems: 'center', gap: 10, font: '400 14px var(--head)', letterSpacing: '.24em', textTransform: 'uppercase', color: 'var(--gold-text)' }}>
          <span style={{ width: 18, height: 1, background: 'currentColor' }} />{ev.label}
        </motion.p>
        <h3 style={{ font: '400 36px/1.1 var(--serif)', color: 'var(--wine)', marginTop: 12 }}><SplitText text={ev.title} inView stagger={0.04} /></h3>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }} style={{ marginTop: 12 }}><Time time={ev.time} ampm={ev.ampm} /></motion.div>
        <Reveal><p style={{ marginTop: 12, fontSize: 14.5, lineHeight: 1.6, textWrap: 'balance', color: 'var(--gold-text)' }}>{ev.text}</p></Reveal>
      </div>
      <span style={innerRule} />
    </motion.article>
  );
}

function CompactCard({ ev }) {
  return (
    <motion.article initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1, ease }} style={{ ...cardShell, padding: '24px var(--card-inset) 0', overflow: 'hidden' }}>
      <div style={{ display: 'flex', gap: 'clamp(12px, 4vw, 18px)', alignItems: 'center' }}>
        <motion.div initial={{ opacity: 0, scale: 0.6, rotate: -20 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={soft(0.2)}
          style={{ flex: 'none', width: 'clamp(60px, 20vw, 90px)', aspectRatio: '1', borderRadius: '50%', padding: 'clamp(4px, 1.3vw, 6px)', border: '1px solid rgba(201,162,79,.7)', background: 'radial-gradient(circle, #fffaf0, #f6e6c9)' }}>
          <img src={assetFiles[`../assets/${ev.image}`] || sLunch} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
        </motion.div>
        <div className="event-details">
          <Reveal><p className="event-label">{ev.label}</p></Reveal>
          <h3 style={{ font: '400 clamp(22px, 7vw, 27px)/1.2 var(--serif)', color: 'var(--wine)', marginTop: 6 }}><SplitText text={ev.title} inView stagger={0.04} /></h3>
          <Reveal><p style={{ marginTop: 8, fontSize: 14, lineHeight: 1.55, textWrap: 'balance', color: 'var(--gold-text)' }}>{ev.text}</p></Reveal>
        </div>
      </div>
      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} style={{ height: 1, background: 'rgba(201,162,79,.5)', marginTop: 20 }} />
      <div style={{ display: 'flex', justifyContent: 'center', padding: '16px 0 20px' }}><Time time={ev.time} ampm={ev.ampm} size={24} /></div>
      <span style={innerRule} />
    </motion.article>
  );
}

export function Schedule() {
  return (
    <section id="schedule" className="section grain">
      <MandalaCorner corner="tr" size={140} opacity={0.2} />
      <Reveal><h2 className="h-section center" style={{ marginBottom: 22 }}>Wedding schedule</h2></Reveal>
      {[...new Set(wedding.schedule.map((ev) => ev.date))].map((date, d) => (
        <div key={date} style={{ marginTop: d ? 34 : 0 }}>
          <DayHeading date={date} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 20 }}>
            {wedding.schedule.filter((ev) => ev.date === date).map((ev) => (ev.style === 'feature' ? <FeatureCard key={ev.title} ev={ev} /> : <CompactCard key={ev.title} ev={ev} />))}
          </div>
        </div>
      ))}
    </section>
  );
}

/* ───────── Gift box ───────── */
export function GiftBox() {
  const [open, setOpen] = useState(false);
  return (
    <section className="section center" style={{ overflow: 'hidden', paddingTop: 16 }}>
      <Reveal><h2 className="h-section">Gift box</h2></Reveal>
      <div style={{ position: 'relative', height: 260, marginTop: 18 }}>
        {open && <Petals count={18} height={300} seed={31} />}
        {open && Array.from({ length: 10 }, (_, k) => (
          <motion.span key={k} aria-hidden="true" initial={{ x: 0, y: 0, opacity: 1, scale: 0 }} animate={{ x: Math.cos(k * 0.63) * 120, y: -60 - Math.sin(k * 0.63) * 80, opacity: 0, scale: 1.4 }} transition={{ duration: 1.4, ease: 'easeOut' }}
            style={{ position: 'absolute', left: '50%', bottom: 120, color: '#e2c78e', fontSize: 18 }}>✦</motion.span>
        ))}
        <motion.button
          type="button"
          aria-label={open ? 'Gift box opened' : 'Open gift box'}
          aria-expanded={open}
          onClick={() => setOpen(true)}
          animate={open ? { y: 30, rotate: 0 } : { rotate: [0, -2.5, 2.5, 0] }}
          transition={open ? { duration: 1.4, ease: SOFT_EASE } : { duration: 3.2, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
          style={{ position: 'absolute', left: '50%', bottom: 10, marginLeft: -80, width: 160, height: 170, border: 0, padding: 0, background: 'none', cursor: open ? 'default' : 'pointer' }}
        >
          <svg viewBox="0 0 160 170" width="160" height="170" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
            <defs>
              <linearGradient id="boxg" x1="0" x2="1"><stop offset="0" stopColor="#7a1a22" /><stop offset=".5" stopColor="#a52a33" /><stop offset="1" stopColor="#6d141b" /></linearGradient>
              <linearGradient id="ribbon" x1="0" x2="1"><stop offset="0" stopColor="#b9893f" /><stop offset=".5" stopColor="#f2d58a" /><stop offset="1" stopColor="#a8772d" /></linearGradient>
            </defs>
            <rect x="20" y="70" width="120" height="98" rx="6" fill="url(#boxg)" />
            <rect x="72" y="70" width="16" height="98" fill="url(#ribbon)" />
            {open && <ellipse cx="80" cy="72" rx="56" ry="8" fill="#3d0a10" />}
          </svg>
          <motion.svg viewBox="0 0 160 170" width="160" height="170"
            animate={open ? { y: -100, x: -26, rotate: -20 } : { y: 0, x: 0, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 30, damping: 12 }}
            style={{ position: 'absolute', inset: 0, overflow: 'visible', originX: 0.1, originY: 0.4 }}>
            <rect x="12" y="50" width="136" height="26" rx="5" fill="url(#boxg)" />
            <rect x="72" y="50" width="16" height="26" fill="url(#ribbon)" />
            <path d="M80 50 C60 20 40 30 52 46 Z M80 50 C100 20 120 30 108 46 Z" fill="url(#ribbon)" />
          </motion.svg>
        </motion.button>
        {!open && <motion.p className="muted" aria-hidden="true" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} style={{ position: 'absolute', left: 0, right: 0, top: 10, fontSize: 14, pointerEvents: 'none' }}>Tap to open ✦</motion.p>}
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={soft(0.5)}
              className="card" style={{ position: 'absolute', left: 20, right: 20, top: 0, padding: '18px 16px' }} role="status">
              <p className="names" style={{ fontSize: 36 }}>Blessings only</p>
              <p className="muted" style={{ fontSize: 14, marginTop: 4 }}>Your presence is the best gift we could ask for.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ───────── Footer ───────── */
// Turn either option off to restore its earlier version independently.
const footerDesign = { devanagari: true, ornateTemple: true };

export function Footer() {
  return (
    <footer className="invitation-footer">
      <GoldDust count={22} seed={12} />
      <Reveal><p className="footer-thanks">Your presence would be the greatest gift we could receive.</p></Reveal>
      <p className="kicker">{wedding.hashtag}</p>
      <div className="footer-temple">
        <img src={diya} alt="" />
        {footerDesign.ornateTemple ? <FooterTemple /> : <TempleSkyline />}
      </div>
      <Reveal delay={0.2} y={5}>
        <p className="footer-blessing" lang={footerDesign.devanagari ? 'sa-Deva' : 'sa-Latn'}>
          {footerDesign.devanagari ? 'ॐ श्री वेंकटेशाय नमः' : 'Om Sri Venkateshaya Namah'}
        </p>
      </Reveal>
    </footer>
  );
}
