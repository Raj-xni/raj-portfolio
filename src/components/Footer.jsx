import { LinkedInIcon, MailIcon, XIcon } from './icons.jsx';
import textureDots from '../assets/texture-dots.png';

const LINKS = ['About', 'Projects', 'Resume'];

export default function Footer() {
  return (
    <footer
      id="contact-me"
      className="relative overflow-hidden border-t border-divider/20 px-6 py-24 sm:px-10"
    >
      <img
        src={textureDots}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 bottom-0 w-[480px] opacity-[0.08]"
      />

      <div className="relative mx-auto flex max-w-[1278px] flex-col items-center gap-10 text-center">
        <span className="self-start font-logo text-[31px] text-white">RAJ SAHANI</span>

        <h2 className="font-pixel text-[56px] leading-none text-white sm:text-[90px] md:text-[119px]">
          LET'S TALK
        </h2>

        <a
          href="mailto:hello@example.com"
          className="rounded-2xl border border-white px-6 py-4 font-body text-[16px] tracking-[0.64px] text-white transition-colors hover:bg-white hover:text-black"
        >
          Open gmail
        </a>

        <nav className="flex flex-wrap items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-pixel text-[26px] font-medium text-white hover:text-white/80"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-8">
          <a href="#" aria-label="LinkedIn" className="text-white hover:text-white/80">
            <LinkedInIcon className="h-[35px] w-[35px]" />
          </a>
          <a href="#" aria-label="Email" className="text-white hover:text-white/80">
            <MailIcon className="h-[41px] w-[41px]" />
          </a>
          <a href="#" aria-label="X (Twitter)" className="text-white hover:text-white/80">
            <XIcon className="h-[29px] w-[29px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
