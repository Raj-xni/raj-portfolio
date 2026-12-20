import { motion } from 'framer-motion';
import { GLASS_SHADOW, GLASS_BLUR, CARD_GRADIENT } from '../lib/styles.js';

const TAGS = ['E-commerce', 'Figma', 'UX Research', 'Prototyping'];
const EASE = [0.22, 1, 0.36, 1];

/**
 * Figma (103:7): root is `flex gap-[104px]` holding two children —
 * [103:6: `flex gap-[32px]` (card + text block)] and [the 128px number,
 * in its own 154x154 box]. The number sits OUTSIDE the card+text group
 * entirely (not interleaved into a 3-col grid with even gaps), and swaps
 * to the opposite side via `reverse`, but the number text itself is
 * always centered in its box on every card.
 */
export default function ProjectCard({ number, reverse = false }) {
  return (
    <motion.div
      className={`flex flex-col items-center gap-10 md:gap-[104px] ${
        reverse ? 'md:flex-row-reverse' : 'md:flex-row'
      }`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div
        className={`flex w-full flex-col items-center gap-6 sm:flex-row sm:gap-10 md:gap-[32px] ${
          reverse ? 'md:flex-row-reverse' : ''
        }`}
      >
        {/*
          Fixed 296x307 (the Figma size) reads as a huge, heavy empty block
          on a narrow phone screen — shrinking it below `sm` keeps it a
          supporting visual instead of the first thing that fills the
          screen. `sm:` and up restore the exact original Figma size.
        */}
        <div
          className={`h-[220px] w-[220px] shrink-0 rounded-pcard border border-[#dcdcdc]/70 sm:h-[307px] sm:w-[296px] ${GLASS_BLUR} ${GLASS_SHADOW}`}
          style={{ backgroundImage: CARD_GRADIENT }}
        />

        <div className="flex w-full max-w-[692px] flex-col gap-4 text-center sm:gap-5 sm:text-left">
          <h3 className="font-pixel text-2xl text-white sm:text-[20px]">Trail Ready</h3>
          <p className="font-body text-[16px] leading-[1.28] tracking-[0.64px] text-white">
            A camping gear e-commerce app built around two user types: curious
            beginners and seasoned outdoor regulars.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:justify-start sm:gap-4">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-[33px] border border-white px-3 py-1.5 font-body text-xs text-white sm:px-4 sm:py-2 sm:text-[13px]"
              >
                {tag}
              </span>
            ))}
          </div>
          <a
            href="#"
            className="mt-2 w-fit self-center rounded-xl border border-white px-5 py-3 font-body text-sm tracking-[0.64px] text-white transition-colors hover:bg-white hover:text-black sm:self-auto sm:rounded-2xl sm:px-6 sm:py-4 sm:text-[16px]"
          >
            View case study
          </a>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="hidden h-[154px] w-[154px] shrink-0 select-none items-center justify-center text-center font-pixel text-[128px] leading-none text-white md:flex"
      >
        {number}
      </span>
    </motion.div>
  );
}
