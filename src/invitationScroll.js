// Called once the cover has finished opening and the page is unlocked.
export function startInvitationScroll() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;

  const root = document.documentElement;
  const inputs = ['pointerdown', 'touchstart', 'wheel', 'keydown', 'click', 'pagehide'];
  const pauseSeconds = 3;
  let position = window.scrollY;
  let lastTime;
  let elapsed = 0;
  let frame;

  function stop() {
    cancelAnimationFrame(frame);
    root.classList.remove('invitation-scrolling');
    for (const event of inputs) window.removeEventListener(event, stop, true);
    document.removeEventListener('visibilitychange', visibilityChanged);
    motion.removeEventListener?.('change', stop);
  }

  function visibilityChanged() {
    cancelAnimationFrame(frame);
    lastTime = undefined;
    if (!document.hidden) frame = requestAnimationFrame(advance);
  }

  function advance(now) {
    // Keep fractional pixels across frames, but yield to scrollbar drags,
    // assistive navigation and any other change in the guest's position.
    if (Math.abs(window.scrollY - position) > 1) return stop();
    const dt = (now - (lastTime ?? now)) / 1000;
    lastTime = now;
    elapsed += dt;
    // Keep listening for guest input while the opening view is still.
    if (elapsed < pauseSeconds) {
      frame = requestAnimationFrame(advance);
      return;
    }

    const bottom = root.scrollHeight - root.clientHeight;
    const speed = Math.min(56, Math.max(32, root.clientHeight / 15));
    const easeIn = Math.min(1, (elapsed - pauseSeconds) / 1.2);
    position = Math.min(bottom, position + speed * easeIn * Math.min(0.064, dt));
    window.scrollTo(0, position);
    if (position >= bottom) return stop();
    frame = requestAnimationFrame(advance);
  }

  // Capture input even on the gallery or music button, without consuming it.
  for (const event of inputs) window.addEventListener(event, stop, { capture: true, passive: true });
  document.addEventListener('visibilitychange', visibilityChanged);
  motion.addEventListener?.('change', stop);
  root.classList.add('invitation-scrolling');
  if (!document.hidden) frame = requestAnimationFrame(advance);
  return stop;
}
