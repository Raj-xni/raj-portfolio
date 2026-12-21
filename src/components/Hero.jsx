import { motion } from 'framer-motion';
import TypewriterHeadline from './TypewriterHeadline.jsx';
import { LinkedInIcon, MailIcon, XIcon, ArrowUpRightIcon } from './icons.jsx';
import heroPortrait from '../assets/hero-portrait.png';

const EASE = [0.22, 1, 0.36, 1];

// Rest of the hero content doesn't wait for the headline to finish typing —
// it fades in a moment after typing starts, so the page doesn't feel
// sluggish to load.
const restVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.5 + i * 0.08, duration: 0.5, ease: EASE },
  }),
};

export default function Hero({ start }) {
  return (
    <section
      id="hero"
      className="relative mx-auto max-w-[1278px] px-6 pb-0 pt-32 sm:pb-24 sm:pt-[186px] sm:px-10 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:overflow-visible lg:pb-0 lg:pt-28"
    >
      <div className="flex flex-col items-start gap-10 lg:w-[858px]">
        {/*
          container-type:inline-size turns this column into the reference
          frame for the headline's cqw-based font-size (see
          TypewriterHeadline.jsx) — the Figma file is a fixed 1278px-wide
          desktop frame where the hero title (49px, Bitcount Grid Single —
          a wide "grid" font) fits its 858px column in exactly two lines.
          A naive responsive breakpoint scale re-wrapped that into four
          lines on narrower viewports; scaling the font to this column's
          *actual* rendered width keeps it to exactly two lines at any
          size, matching Figma 1:1 once the column reaches 858px.
        */}
        {/*
          Gaps below are tuned for proximity, not an even progression: the
          headline and its supporting line belong to one idea, so they sit
          close (lg:gap-5); the CTAs are the next distinct group, so there's
          real separation before them (lg:gap-10); the social row is the
          most separate of all — a different kind of action entirely — so
          it gets the largest gap (lg:gap-16). Tightening these three also
          means the vertically-centered content block is shorter overall,
          which (combined with the section's lg:pt-28 above) pushes more of
          the resulting whitespace to read as breathing room above the
          headline and below the social row, instead of being smeared
          evenly between every block. Below `lg` the original, more evenly-
          spaced values are untouched.
        */}
        <div className="flex w-full flex-col gap-20 [container-type:inline-size] lg:gap-16">
          <div className="flex flex-col gap-16 lg:gap-10">
            <div className="flex flex-col gap-12 lg:gap-5">
              <TypewriterHeadline start={start} />
              <motion.p
                className="max-w-[624px] font-body text-[16px] leading-[1.28] tracking-[0.64px] text-white"
                custom={0}
                initial="hidden"
                animate={start ? 'visible' : 'hidden'}
                variants={restVariants}
              >
                I care about the small details that make an interface feel
                effortless. Currently looking for a UI/UX internship where I
                can learn fast and build things people love.
              </motion.p>
            </div>

            <motion.div
              className="flex flex-wrap items-center gap-10"
              custom={1}
              initial="hidden"
              animate={start ? 'visible' : 'hidden'}
              variants={restVariants}
            >
              <a
                href="#projects"
                className="rounded-xl border border-white px-5 py-3 font-body text-sm tracking-[0.64px] text-white transition-colors hover:bg-white hover:text-black sm:rounded-2xl sm:px-6 sm:py-4 sm:text-[16px]"
              >
                View Projects
              </a>
              <a
                href="mailto:hello@example.com"
                className="flex items-center gap-4 font-body text-sm tracking-[0.64px] text-white sm:text-[16px]"
              >
                Let's Talk
                <ArrowUpRightIcon className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            </motion.div>
          </div>

          <motion.div
            className="flex items-center gap-8"
            custom={2}
            initial="hidden"
            animate={start ? 'visible' : 'hidden'}
            variants={restVariants}
          >
            <a href="#" aria-label="LinkedIn" className="text-white/90 hover:text-white">
              <LinkedInIcon className="h-[35px] w-[35px]" />
            </a>
            <a href="#" aria-label="Email" className="text-white/90 hover:text-white">
              <MailIcon className="h-[41px] w-[41px]" />
            </a>
            <a href="#" aria-label="X (Twitter)" className="text-white/90 hover:text-white">
              <XIcon className="h-[29px] w-[29px]" />
            </a>
          </motion.div>
        </div>
      </div>

      {/*
        Figma positions this as an absolutely-placed element (94:60) that
        bleeds off the right edge of the 1278px frame: bottom:-27px,
        right:-82px, 608x501, natural (unrounded) corners. Below the
        breakpoint where that stops making layout sense, it drops into
        normal flow instead so it doesn't get clipped off-screen.

        The -27px bottom bleed assumed a frame taller than any viewport;
        now that the hero section is sized to fit the screen in one view
        (`lg:min-h-screen`), that same bleed pushes the portrait's bottom
        edge past the fold, forcing a few pixels of scroll to see all of
        it. Dropping it to bottom-0 keeps the right-edge bleed (still
        matches Figma) while keeping the whole image on-screen.

        Below `sm`, the image sits large and pinned to the right edge of
        the section — `ml-auto` pushes it right within the flow, and the
        negative right margin (matching the section's own px-6 padding)
        lets it bleed right to the actual screen edge, echoing the
        desktop version's right-edge bleed instead of sitting boxed in
        by the page padding. The section's own bottom padding is zeroed
        out below `sm` too, so the divider border on the next section
        (Projects.jsx) lands exactly on the image's bottom edge instead
        of leaving a gap below it. `sm:` and up restore the original
        full-width sizing and spacing untouched.
      */}
      <motion.div
        className="ml-auto mr-[-24px] mt-8 w-[98%] max-w-[460px] sm:mx-0 sm:w-full sm:max-w-[608px] lg:absolute lg:bottom-0 lg:right-[-82px] lg:mt-0 lg:w-[608px] lg:max-w-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: start ? 1 : 0 }}
        transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
      >
        <img
          src={heroPortrait}
          alt="Halftone-style portrait illustration of Raj Sahani"
          className="w-full"
        />
      </motion.div>
    </section>
  );
}
