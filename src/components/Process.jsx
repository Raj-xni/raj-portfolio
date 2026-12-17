import { motion } from 'framer-motion';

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
    <section className="mx-auto max-w-[1278px] border-t border-white/10 px-6 py-24 sm:px-10">
      <h2 className="font-pixel text-3xl text-white">My Process.</h2>

      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-[1fr_553fr]">
        {/* Single straight vertical connector — left-aligned, consistent
            indentation for every step, no zigzag. */}
        <div className="relative flex flex-col gap-16 pl-10">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[7px] top-6 w-px bg-white/20"
          />
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              className="relative"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
            >
              <span
                aria-hidden="true"
                className="absolute -left-10 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-bg"
              />
              <div className="flex items-baseline gap-3">
                <span className="font-pixel text-base text-white/60">{step.n}</span>
                <h3 className="font-pixel text-xl text-white">{step.title}</h3>
              </div>
              <p className="mt-2 max-w-xl text-white/75">{step.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="hidden items-center justify-center rounded-card bg-gradient-to-br from-panel to-black md:flex"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="p-10 text-center text-sm text-white/30">
            Process illustration
          </span>
        </motion.div>
      </div>
    </section>
  );
}
