import { motion } from 'framer-motion';
import LensParagraph from './LensParagraph.jsx';

const BIO_PARAGRAPHS = [
  "I'm Raj, a UI/UX designer based in Karnataka, India. I'm currently working through the Google UX Design Professional Certificate.",
  "I got into design through curiosity about why people do what they do, not just how screens look. That's shaped how I work: talk to users first, test ideas early, and keep refining based on what I actually learn.",
  "Right now I'm looking for a UI/UX design internship where I can learn fast and do real work.",
];

const EASE = [0.22, 1, 0.36, 1];

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1278px] border-t border-divider/20 px-6 py-24 sm:px-10"
    >
      <h2 className="font-pixel text-[31px] text-white">About me.</h2>

      <div className="mt-16 grid grid-cols-1 items-start gap-10 md:grid-cols-[405fr_765fr]">
        {/* Matches the Figma exactly: this is a placeholder card (gradient +
            border), not a photo yet — with the wordmark as a label at the
            bottom, same as the design file. Swap in a real portrait whenever
            you add one to Figma. */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative flex h-[356px] w-full max-w-[405px] items-end rounded-pcard border border-placeholder p-10"
          style={{
            backgroundImage:
              'linear-gradient(-0.75deg, rgb(13,13,13) 1%, rgba(142,142,142,0) 133%)',
          }}
        >
          <span className="font-logo text-[31px] text-white">RAJ SAHANI</span>
        </motion.div>

        {/* The interactive lens effect sits over the bio. The full text is
            exposed to assistive tech via aria-label on LensParagraph's own
            stage element; nothing here is lost for screen reader users. */}
        <div className="flex max-w-[765px] flex-col gap-4">
          {BIO_PARAGRAPHS.map((p) => (
            <LensParagraph key={p} text={p} className="min-h-[70px]" />
          ))}
        </div>
      </div>
    </section>
  );
}
