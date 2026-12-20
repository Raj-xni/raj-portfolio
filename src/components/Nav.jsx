import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GLASS_SHADOW, GLASS_BLUR } from '../lib/styles.js';
import { MenuIcon, CloseIcon } from './icons.jsx';

const LINKS = ['About', 'Projects', 'Resume', 'Contact me'];
const EASE = [0.22, 1, 0.36, 1];

/**
 * Real page nav. Matches the Figma "top bar" node (94:31) exactly: a
 * translucent frosted-glass pill — bg-white/10 + 12.5px backdrop blur +
 * a soft #404040 border + the design system's 5-layer drop shadow — not a
 * flat fill. rounded-[20px], Audiowide logo (31px), Bitcount Grid Single
 * nav links (20px, 32px gap), px-6 py-4 padding.
 *
 * Classes deliberately match the IntroLoader's final "nav" state exactly
 * (same position, radius, background) so when the intro overlay fades out
 * there is zero visual jump.
 *
 * Figma only designs the desktop nav row, so below `sm` the links collapse
 * behind a hamburger button instead of just disappearing — without this
 * there was no way to reach About/Projects/Resume/Contact on a phone.
 */
export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 mx-4 mt-4 flex items-center justify-between rounded-nav border border-[#404040]/50 bg-white/10 px-6 py-4 sm:mx-8 ${GLASS_BLUR} ${GLASS_SHADOW}`}
    >
      <span className="whitespace-nowrap font-logo text-lg text-white sm:text-xl md:text-[26px] lg:text-[31px]">
        RAJ SAHANI
      </span>

      <nav className="hidden items-center gap-4 sm:flex md:gap-6 lg:gap-8">
        {LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
            className="whitespace-nowrap font-pixel text-sm text-white transition-colors hover:text-white/80 md:text-base lg:text-[20px]"
          >
            {link}
          </a>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="text-white sm:hidden"
      >
        {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE }}
            className={`absolute left-0 right-0 top-[calc(100%+8px)] flex flex-col items-center gap-6 rounded-nav border border-[#404040]/50 bg-bg/95 px-6 py-8 sm:hidden ${GLASS_BLUR} ${GLASS_SHADOW}`}
          >
            {LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setOpen(false)}
                className="font-pixel text-xl text-white transition-colors hover:text-white/80"
              >
                {link}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
