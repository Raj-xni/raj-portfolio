import { LinkedInIcon, MailIcon, XIcon } from './icons.jsx';
import textureDots from '../assets/texture-dots.png';

const LINKS = ['About', 'Projects', 'Resume'];

export default function Footer() {
  return (
    <footer
      id="contact-me"
      className="relative overflow-hidden border-t border-white/10 px-6 py-24 sm:px-10"
    >
      <img
        src={textureDots}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 bottom-0 w-[480px] opacity-30 mix-blend-screen"
      />

      <div className="relative mx-auto flex max-w-[1278px] flex-col items-center gap-10 text-center">
        <span className="self-start font-pixel text-xl text-white">RAJ SAHANI</span>

        <h2 className="font-pixel text-4xl text-white sm:text-6xl">LET'S TALK</h2>

        <a
          href="mailto:hello@example.com"
          className="rounded-2xl border border-white px-6 py-4 text-base text-white transition-colors hover:bg-white hover:text-black"
        >
          Open gmail
        </a>

        <nav className="flex flex-wrap items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-pixel text-base text-white/80 hover:text-white"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-8">
          <a href="#" aria-label="LinkedIn" className="text-white/90 hover:text-white">
            <LinkedInIcon className="h-9 w-9" />
          </a>
          <a href="#" aria-label="Email" className="text-white/90 hover:text-white">
            <MailIcon className="h-10 w-10" />
          </a>
          <a href="#" aria-label="X (Twitter)" className="text-white/90 hover:text-white">
            <XIcon className="h-7 w-7" />
          </a>
        </div>
      </div>
    </footer>
  );
}
