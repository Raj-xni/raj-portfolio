import { motion } from 'framer-motion';

const TAGS = ['E-commerce', 'Figma', 'UX Research', 'Prototyping'];
const EASE = [0.22, 1, 0.36, 1];

export default function ProjectCard({ number, reverse = false }) {
  return (
    <motion.div
      className="grid grid-cols-1 items-center gap-10 md:grid-cols-[296px_1fr_auto]"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div
        className={`h-[307px] w-full max-w-[296px] rounded-pcard border border-placeholder/70 ${
          reverse ? 'md:order-3' : 'md:order-1'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(-1deg, rgb(13,13,13) 1%, rgba(142,142,142,0) 133%)',
        }}
      />

      <div className="flex flex-col gap-5 md:order-2">
        <h3 className="font-pixel text-[20px] text-white">Trail Ready</h3>
        <p className="max-w-[692px] font-body text-[16px] leading-[1.28] tracking-[0.64px] text-white">
          A camping gear e-commerce app built around two user types: curious
          beginners and seasoned outdoor regulars.
        </p>
        <div className="flex flex-wrap gap-3">
          {TAGS.map((tag) => (
            <span
              key={tag}
              className="rounded-[33px] border border-white px-4 py-2 font-body text-[13px] text-white"
            >
              {tag}
            </span>
          ))}
        </div>
        <a
          href="#"
          className="mt-2 w-fit rounded-2xl border border-white px-6 py-4 font-body text-[16px] tracking-[0.64px] text-white transition-colors hover:bg-white hover:text-black"
        >
          View case study
        </a>
      </div>

      <span
        aria-hidden="true"
        className={`hidden select-none font-pixel text-[128px] leading-none text-white md:block ${
          reverse ? 'md:order-1' : 'md:order-3'
        }`}
      >
        {number}
      </span>
    </motion.div>
  );
}
