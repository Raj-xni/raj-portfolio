import { motion } from 'framer-motion';
import LensParagraph from './LensParagraph.jsx';
import { GLASS_SHADOW, GLASS_BLUR, ABOUT_CARD_GRADIENT } from '../lib/styles.js';

const BIO_PARAGRAPHS = [
  "I'm Raj, a UI/UX designer based in Karnataka, India. I'm currently working through the Google UX Design Professional Certificate.",
  "I got into design through curiosity about why people do what they do, not just how screens look. That's shaped how I work: talk to users first, test ideas early, and keep refining based on what I actually learn.",
  "Right now I'm looking for a UI/UX design internship where I can learn fast and do real work.",
];

const EASE = [0.22, 1, 0.36, 1];

export default function About() {
  return (
    // Full-bleed divider wrapper — see the comment in Projects.jsx.
    <section id="about" className="border-t border-divider/20">
      <div className="mx-auto max-w-[1278px] px-6 py-16 sm:px-10 sm:py-24">
        <h2 className="font-pixel text-4xl text-white sm:text-[31px]">About me.</h2>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 sm:mt-16 sm:gap-10 md:grid-cols-[405fr_765fr]">
          {/*
            Figma (103:15): an EMPTY placeholder card — border #dcdcdc (full
            opacity, not the ~70% used on the project cards), 405x356,
            44px radius — with just the wordmark centered near the bottom
            (pt-[303px] pb-[19px] pushes it down, justify-center keeps it
            centered horizontally). Not a photo.

            That bottom-weighted padding was tuned for the full 356px-tall
            desktop card. Shrinking the card for mobile (so it doesn't
            dominate the screen before any readable text) needs its own,
            simpler centered padding instead of scaling those offsets down;
            `sm:` and up restore the exact Figma card untouched.
          */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE }}
            className={`mx-auto flex h-[200px] w-full max-w-[280px] items-center justify-center rounded-pcard border border-placeholder p-6 sm:mx-0 sm:h-[356px] sm:max-w-[405px] sm:justify-center sm:pb-[19px] sm:pl-[87px] sm:pr-[27px] sm:pt-[303px] ${GLASS_BLUR} ${GLASS_SHADOW}`}
            style={{ backgroundImage: ABOUT_CARD_GRADIENT }}
          >
            <span className="whitespace-nowrap font-logo text-xl text-white sm:text-[31px]">
              RAJ SAHANI
            </span>
          </motion.div>

          {/* The interactive lens effect sits over the bio. The full text
              is exposed to assistive tech via aria-label on LensParagraph's
              own stage element; nothing here is lost for screen reader
              users. */}
          <div className="flex max-w-[765px] flex-col gap-4">
            {BIO_PARAGRAPHS.map((p) => (
              <LensParagraph key={p} text={p} className="min-h-[70px]" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
