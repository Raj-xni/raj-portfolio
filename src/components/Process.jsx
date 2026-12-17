import { motion } from 'framer-motion';
import processIllustration from '../assets/process-illustration.png';

const STEPS = [
  {
    n: '01.',
    title: 'Listen & learn',
    body: 'Start with people, context, and the real problem beneath the brief.',
  },
  {
    n: '02.',
    title: 'Make Sense',
    body: 'Find patterns, frame opportunities, and agree on what matters most.',
  },
  {
    n: '03.',
    title: 'Try & Refine',
    body: 'Turn ideas into testable things, then learn from real users and improve.',
  },
];

const EASE = [0.22, 1, 0.36, 1];

export default function Process() {
  return (
    <section className="mx-auto max-w-[1278px] border-t border-divider/20 px-6 py-24 sm:px-10">
      <h2 className="font-pixel text-[31px] text-white">My Process.</h2>

      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-[1fr_553fr]">
        {/* Single straight vertical connector between step numbers — matches
            the Figma's thin vertical line segments, left-aligned, no zigzag. */}
        <div className="relative flex flex-col gap-10 pl-10">
          <span
            aria-hidden="true"
            className="absolute bottom-10 left-[7px] top-10 w-px bg-white/30"
          />
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-pixel text-[31px] text-white">{step.n}</span>
                <h3 className="font-pixel text-[25px] text-white">{step.title}</h3>
              </div>
              <p className="mt-2 max-w-xl font-body text-[16px] leading-[1.28] tracking-[0.64px] text-white">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="hidden items-center justify-center md:flex"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <img
            src={processIllustration}
            alt="Illustration representing the design process: interlocking gears and an hourglass"
            className="max-w-[553px]"
          />
        </motion.div>
      </div>
    </section>
  );
}
