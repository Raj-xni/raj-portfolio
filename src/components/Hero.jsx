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
      className="mx-auto flex max-w-[1278px] flex-col gap-16 px-6 pb-24 pt-[168px] sm:px-10"
    >
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[858fr_608fr]">
        <div className="flex flex-col gap-20">
          <div className="flex flex-col gap-16">
            <div className="flex flex-col gap-12">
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
                className="rounded-2xl border border-white px-6 py-4 font-body text-[16px] tracking-[0.64px] text-white transition-colors hover:bg-white hover:text-black"
              >
                View Projects
              </a>
              <a
                href="mailto:hello@example.com"
                className="flex items-center gap-4 font-body text-[16px] tracking-[0.64px] text-white"
              >
                Let's Talk
                <ArrowUpRightIcon className="h-6 w-6" />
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

        <motion.div
          className="order-first md:order-none md:-mb-8 md:-mr-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: start ? 0.89 : 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
        >
          <img
            src={heroPortrait}
            alt="Halftone-style portrait illustration of Raj Sahani"
            className="w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
