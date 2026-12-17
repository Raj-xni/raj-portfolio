const LINKS = ['About', 'Projects', 'Resume', 'Contact me'];

/**
 * Real page nav. Its classes deliberately match the IntroLoader's final
 * "nav" state exactly (same position, height, radius, background) so when
 * the intro overlay fades out there is zero visual jump — this nav has been
 * sitting underneath, already in place, the whole time.
 */
export default function Nav() {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 mx-4 mt-4 flex h-[72px] items-center justify-between rounded-full bg-pill px-6 sm:mx-8 sm:px-8">
      <span className="font-pixel text-xl tracking-wide text-white sm:text-2xl">
        RAJ SAHANI
      </span>
      <nav className="hidden items-center gap-8 sm:flex">
        {LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
            className="font-pixel text-base text-white/90 transition-colors hover:text-white"
          >
            {link}
          </a>
        ))}
      </nav>
    </header>
  );
}
