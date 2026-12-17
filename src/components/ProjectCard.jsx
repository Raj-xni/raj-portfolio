import { motion } from 'framer-motion';

const TAGS = ['E-commerce', 'Figma', 'UX Research', 'Prototyping'];
const EASE = [0.22, 1, 0.36, 1];

export default function ProjectCard({ number, reverse = false }) {
  return (
    <motion.div
      className={`grid grid-cols-1 items-center gap-8 md:grid-cols-2 ${
        reverse ? 'md:[&>*:first-child]:order-2' : ''
      }`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="relative aspect-[296/307] w-full max-w-[296px] overflow-hidden rounded-card bg-gradient-to-br from-panel to-black">
        <span className="pointer-events-none absolute -right-4 -top-6 select-none font-pixel text-7xl text-white/10 sm:text-8xl">
          {number}
        </span>
      </div>

      <div className="flex flex-col gap-5">
        <h3 className="font-pixel text-2xl text-white">Trail Ready</h3>
        <p className="max-w-[560px] text-base leading-relaxed text-white/75">
          A camping gear e-commerce app built around two user types: curious
          beginners and seasoned outdoor regulars.
        </p>
        <div className="flex flex-wrap gap-3">
          {TAGS.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/25 px-4 py-2 text-sm text-white/85"
            >
              {tag}
            </span>
          ))}
        </div>
        <a
          href="#"
          className="mt-2 w-fit rounded-2xl border border-white px-6 py-4 text-base text-white transition-colors hover:bg-white hover:text-black"
        >
          View case study
        </a>
      </div>
    </motion.div>
  );
}
