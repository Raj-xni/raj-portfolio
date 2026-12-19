import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GLASS_SHADOW, GLASS_BLUR } from '../lib/styles.js';

const NAV_LINKS = ['About', 'Projects', 'Resume', 'Contact me'];
// Same glass fill in every phase (loading pill AND final nav) so the only
// thing `layout` has to interpolate is position/size/radius — a smooth,
// continuous morph instead of a background snapping mid-animation.
const GLASS_FILL = `border border-[#404040]/50 bg-white/10 ${GLASS_BLUR} ${GLASS_SHADOW}`;
const LOADING_MS = 1800;
const DOT_COUNT = 16;
const EASE = [0.22, 1, 0.36, 1];

/**
 * IntroLoader
 *
 * Phase machine:
 *   'loading' -> name sits in a pill, centered, large. Dotted bar fills.
 *   'morph'   -> the SAME pill element (single motion.div with `layout`)
 *                animates position + scale + width together into the
 *                top nav bar shape. One continuous motion, not two steps.
 *   'links'   -> nav links fade in on the right side of the now-expanded bar.
 *   'done'    -> overlay unmounts, page content (already rendered behind it)
 *                is revealed, onComplete() fires so Hero can start typing.
 *
 * Plays once per browser session (sessionStorage flag).
 */
export default function IntroLoader({ onComplete }) {
  const alreadyPlayed =
    typeof window !== 'undefined' && sessionStorage.getItem('introPlayed') === '1';
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [phase, setPhase] = useState(
    alreadyPlayed || prefersReducedMotion ? 'done' : 'loading'
  );
  const [progress, setProgress] = useState(0);
  const startRef = useRef(null);
  const rafRef = useRef(null);

  // Lock body scroll while the intro overlay is up.
  useEffect(() => {
    if (phase === 'done') return;
    document.body.classList.add('intro-lock');
    return () => document.body.classList.remove('intro-lock');
  }, [phase]);

  // Drive the loading bar with rAF (time-based, not a fixed interval) so it
  // stays smooth regardless of frame rate.
  useEffect(() => {
    if (phase !== 'loading') return;
    startRef.current = performance.now();

    function tick(now) {
      const elapsed = now - startRef.current;
      const pct = Math.min(1, elapsed / LOADING_MS);
      setProgress(pct);
      if (pct < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setPhase('morph');
      }
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [phase]);

  function handleBarLayoutComplete() {
    if (phase === 'morph') {
      setPhase('links');
    }
  }

  useEffect(() => {
    if (phase !== 'links') return;
    const t = setTimeout(() => {
      sessionStorage.setItem('introPlayed', '1');
      setPhase('done');
      onComplete?.();
    }, 450); // let the nav links finish fading in before revealing hero
    return () => clearTimeout(t);
  }, [phase, onComplete]);

  useEffect(() => {
    if (phase === 'done' && alreadyPlayed) {
      onComplete?.(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filledDots = Math.round(progress * DOT_COUNT);
  const isNav = phase === 'morph' || phase === 'links';

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="intro-overlay"
          className="fixed inset-0 z-50 bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {/* The single pill/bar element — this is what "moves up and
              expands" as one continuous motion via Framer Motion's layout
              animation, rather than two separate elements handing off. */}
          <motion.div
            layout
            onLayoutAnimationComplete={handleBarLayoutComplete}
            transition={{ layout: { duration: 0.75, ease: EASE } }}
            className={
              isNav
                ? `fixed left-0 right-0 top-0 z-50 mx-4 mt-4 flex items-center justify-between rounded-nav px-6 py-4 sm:mx-8 ${GLASS_FILL}`
                : `absolute left-1/2 top-1/2 flex w-fit -translate-x-1/2 -translate-y-1/2 items-center rounded-nav px-10 py-6 ${GLASS_FILL}`
            }
          >
            <motion.span
              layout
              className={
                isNav
                  ? 'font-logo text-xl text-white sm:text-[31px]'
                  : 'font-logo text-4xl text-white sm:text-6xl'
              }
            >
              RAJ SAHANI
            </motion.span>

            <AnimatePresence>
              {phase === 'links' && (
                <motion.div
                  key="nav-links"
                  className="hidden items-center gap-8 sm:flex"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  {NAV_LINKS.map((link) => (
                    <span
                      key={link}
                      className="font-pixel text-[20px] text-white"
                    >
                      {link}
                    </span>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Loading bar — only visible pre-morph, fades out as the pill
              starts to move. */}
          <AnimatePresence>
            {phase === 'loading' && (
              <motion.div
                key="loading-bar"
                className="absolute left-1/2 top-1/2 mt-20 flex -translate-x-1/2 translate-y-10 gap-1"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {Array.from({ length: DOT_COUNT }).map((_, i) => (
                  <span
                    key={i}
                    className={
                      'h-3 w-3 rounded-[2px] transition-colors duration-150 ' +
                      (i < filledDots ? 'bg-white' : 'bg-white/15')
                    }
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
