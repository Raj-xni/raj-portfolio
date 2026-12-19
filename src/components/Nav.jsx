import { GLASS_SHADOW, GLASS_BLUR } from '../lib/styles.js';

const LINKS = ['About', 'Projects', 'Resume', 'Contact me'];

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
 */
export default function Nav() {
  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 mx-4 mt-4 flex items-center justify-between rounded-nav border border-[#404040]/50 bg-white/10 px-6 py-4 sm:mx-8 ${GLASS_BLUR} ${GLASS_SHADOW}`}
    >
      <span className="font-logo text-xl text-white sm:text-[31px]">
        RAJ SAHANI
      </span>
      <nav className="hidden items-center gap-8 sm:flex">
        {LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
            className="font-pixel text-base text-white transition-colors hover:text-white/80 sm:text-[20px]"
          >
            {link}
          </a>
        ))}
      </nav>
    </header>
  );
}
