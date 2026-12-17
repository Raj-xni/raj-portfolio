const LINKS = ['About', 'Projects', 'Resume', 'Contact me'];

/**
 * Real page nav. Matches the Figma "top bar" node exactly: bg #2a2a2a,
 * rounded-[33px], Audiowide logo (31px), Bitcount Grid Single nav links
 * (20px, 32px gap), px-6 py-4 padding.
 *
 * Classes deliberately match the IntroLoader's final "nav" state exactly
 * (same position, radius, background) so when the intro overlay fades out
 * there is zero visual jump.
 */
export default function Nav() {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 mx-4 mt-4 flex items-center justify-between rounded-[33px] bg-pill px-6 py-4 sm:mx-8">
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
