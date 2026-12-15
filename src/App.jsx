import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { startInvitationScroll } from './invitationScroll.js';
import Intro from './components/Intro.jsx';
import Music from './components/Music.jsx';
import { Ceremony, Countdown, Footer, Gallery, SaveTheDate, Schedule, TwoOfUs, WeddingVenue } from './components/Story.jsx';

export default function App() {
  const [phase, setPhase] = useState('closed');
  const opened = phase !== 'closed';
  const locked = phase !== 'open';
  const reduced = useReducedMotion();
  const page = useRef(null);
  const guest = useMemo(() => {
    const to = new URLSearchParams(window.location.search).get('to');
    return to ? to.trim().slice(0, 40) : '';
  }, []);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useLayoutEffect(() => {
    if (!locked) {
      page.current.focus({ preventScroll: true });
      return startInvitationScroll();
    }
    document.body.classList.add('locked');
    window.scrollTo(0, 0);
    return () => document.body.classList.remove('locked');
  }, [locked]);

  return (
    <>
      {locked && (
        <Intro guest={guest} opening={opened} reduced={reduced}
          onOpen={() => setPhase('opening')} onComplete={() => setPhase('open')} />
      )}
      <div inert={locked ? '' : undefined} aria-hidden={locked}>
        <Music autoStart={opened} reduced={reduced} />
      </div>
      <motion.div aria-hidden="true" style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 3, zIndex: 40, originX: 0, scaleX: progress, background: 'linear-gradient(90deg, #e8901c, #b9893f, #8a1c24)' }} />
      <main className="page" ref={page} tabIndex={-1} inert={locked ? '' : undefined} aria-hidden={locked}>
        <SaveTheDate opened={opened} reduced={reduced} />
        <Ceremony />
        <TwoOfUs />
        <Gallery />
        <WeddingVenue />
        <Countdown />
        <Schedule />
        <Footer />
      </main>
    </>
  );
}
