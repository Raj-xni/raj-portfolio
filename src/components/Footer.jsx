import { LinkedInIcon, MailIcon, XIcon } from './icons.jsx';
import footerSaturn from '../assets/footer-saturn.png';

const LINKS = ['About', 'Projects', 'Resume'];

export default function Footer() {
  return (
    <footer
      id="contact-me"
      className="relative overflow-hidden border-t border-divider/20 px-6 py-24 sm:px-10"
    >
      {/*
        Figma "image 2" (94:3): a halftone ring/"saturn" graphic sitting
        behind the whole footer, ~969x602, bleeding past the right edge of
        the page. The asset here is captured already composited at its
        design opacity (8%), so it's placed at natural pixel values with
        no extra CSS opacity on top of that.
      */}
      <img
        src={footerSaturn}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-1/2 w-[640px] max-w-none -translate-y-1/2 sm:-right-24 sm:w-[820px] md:-right-10 md:w-[969px]"
      />

      <div className="relative mx-auto flex max-w-[1278px] flex-col items-center gap-[35px] text-center">
        {/*
          `relative z-10` forces this heading onto its own compositing
          layer, separate from the footer-saturn image behind it — see the
          long comment in TypewriterHeadline.jsx for why that's needed:
          without it, this dot-matrix font rendered with a cluster of
          glyphs corrupted into overlapping dots wherever it overlapped a
          large image in the same paint tile (a real Chromium/Skia
          rendering bug, not a layout issue).
        */}
        <h2 className="relative z-10 font-pixel text-[56px] leading-none text-white sm:text-[90px] md:text-[119px]">
          LET'S TALK
        </h2>

        <div className="flex flex-col items-center gap-5 sm:gap-7">
          <a
            href="mailto:hello@example.com"
            className="rounded-xl border border-white px-5 py-3 font-body text-base text-white transition-colors hover:bg-white hover:text-black sm:rounded-2xl sm:px-6 sm:py-4 sm:text-[20px]"
          >
            Open gmail
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
            {LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-pixel text-lg font-medium text-white hover:text-white/80 sm:text-[26px]"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex items-center gap-8">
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
