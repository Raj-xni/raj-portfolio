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
    // Full-bleed divider wrapper — see the comment in Projects.jsx.
    <section className="border-t border-divider/20">
      <div className="mx-auto max-w-[1278px] px-6 py-16 sm:px-10 sm:py-24">
        <h2 className="font-pixel text-4xl text-white sm:text-[31px]">My Process.</h2>

        {/*
          Figma's widest step row (Frame 35, 103:13) is 638px; the gear
          illustration (image 5, 94:117) is 553px — `638fr_553fr` reproduces
          that ratio. A plain `1fr_553fr` (a stray leftover from an earlier
          edit) instead gave the text column just 1/554th of the row's
          width, squeezing every line of step copy down to a handful of
          characters — the "process section looks completely different" bug.
        */}
        <div className="mt-10 grid grid-cols-1 gap-12 sm:mt-16 md:grid-cols-[638fr_553fr]">
          {/*
            Figma (103:12/11/13): each step is its own frame, number + title
            column at a 5px gap, the connecting line drawn in two ~126px
            segments between consecutive step numbers — reproduced here as
            one continuous line, inset to start/end just past each number.
            The steps themselves sit ~100-108px apart (Frame34 -> Frame33 ->
            Frame35 y-deltas), not the ~40px of a plain gap-10 — that
            compressed spacing was the "process section looks completely
            different" bug.
          */}
          <div className="relative flex flex-col gap-16 pl-8 sm:gap-24 sm:pl-10">
            <span
              aria-hidden="true"
              className="absolute bottom-12 left-[5px] top-12 w-px bg-white/30 sm:left-[7px]"
            />
            {STEPS.map((step, i) => (
              <motion.div
                key={step.n}
                className="flex items-start gap-[5px]"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
              >
                <span className="font-pixel text-2xl leading-none text-white sm:text-[31px]">
                  {step.n}
                </span>
                <div className="flex flex-col gap-3 sm:gap-[18px]">
                  <h3 className="font-pixel text-xl leading-none text-white sm:text-[25px]">
                    {step.title}
                  </h3>
                  <p className="max-w-xl font-body text-[16px] leading-[1.28] tracking-[0.64px] text-white">
                    {step.body}
                  </p>
                </div>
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
      </div>
    </section>
  );
}
