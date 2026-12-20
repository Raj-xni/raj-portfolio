import { useEffect, useRef, useState } from 'react';

const LINE_1 = "Hi! I'm Raj UI/UX Designer,";
const LINE_2 = 'Crafting Digital Experiences.';
const CHAR_MS = 45;
const LINE_PAUSE_MS = 250;

// Figma (94:41, "hero title"): Bitcount Grid Single, 49px, 15px row gap,
// in a fixed 858px-wide column — both lines fit on exactly one line each
// at that width. Below is a fluid font-size, in container-query width
// units (cqw) relative to the hero text column (see Hero.jsx's
// [container-type:inline-size] wrapper), scaled so the ratio of
// font-size to column width always matches the 49px/858px Figma
// reference. Because this is a monospace font, that ratio keeps each line
// to exactly one row (never re-wrapping into four lines) at *any*
// container width — font-size and the text's rendered width scale by the
// same factor, so they cancel out and the line always fits. The clamp's
// lower bound only has to stop the text from going below a legible size
// on an unrealistically narrow container; it must stay well under the
// smallest value the cqw math will ever actually produce on a real phone
// (~15-16px around 320-375px wide), or it overrides the proportional
// value and the (now too-large-for-its-column) text overflows/clips at
// the viewport edge instead of shrinking to fit.
//
// (Below `lg` this formula no longer applies at all — see the
// `.hero-heading` class in index.css, which swaps in a mobile-appropriate
// size instead, since this proportional-fit trick only makes sense once
// there's a wide enough column for two unbroken lines to look right.)

/**
 * Types LINE_1 then LINE_2 out character by character. Starts only once
 * `start` is true (i.e. once the intro/nav animation has finished).
 *
 * The "typing" reveal renders every character of each line up front, in
 * its final shaped position, and only toggles each one's opacity as
 * `typedCount` advances (see TypeLine below) — it never grows or mutates a
 * text node's string content. Growing a string one character at a time via
 * repeated `setState` forces this font (a dot-matrix "grid" variable font)
 * to re-shape the whole line on every keystroke, and in real
 * Chromium/Chrome-based browsers that repeated re-shaping corrupts the
 * glyph atlas partway through the line — letters a bit past where typing
 * briefly paused (reliably around "Experien-") rendered as garbled,
 * overlapping dots instead of real glyphs. Shaping each character exactly
 * once (safe here since this is a monospace grid font with no cross-glyph
 * kerning) and only ever flipping an already-shaped glyph's opacity avoids
 * that re-shaping entirely, which fixes the corruption.
 *
 * Accessibility: the full text is always present via aria-label on the
 * container; the animated, partially-typed spans are aria-hidden so screen
 * readers get the complete headline immediately rather than nothing.
 *
 * `relative z-10` below isn't decorative — it gives the headline its own
 * stacking context/compositing layer. Without it, this text intermittently
 * rendered with a cluster of glyphs corrupted into overlapping dots in
 * real Chromium-based browsers (confirmed outside headless screenshots
 * too) wherever it happened to sit near the large hero portrait image —
 * a browser tiled-rendering bug where the image's paint was clobbering
 * already-rendered text in a shared raster tile. Isolating the text onto
 * its own layer stops the two from ever sharing a tile.
 *
 * Font-size lives in the `.hero-heading` CSS class (index.css), not an
 * inline style here — see that rule for why mobile/tablet and desktop need
 * genuinely different formulas. `leading-snug lg:leading-none` matches:
 * wrapped mobile lines need real line-height, the desktop single-row-per-
 * line layout doesn't.
 */
export default function TypewriterHeadline({ start }) {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [cursorLine, setCursorLine] = useState(1);
  const [done, setDone] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!start) return;

    let cancelled = false;

    function typeLine(text, setCount, onLineDone) {
      let i = 0;
      function step() {
        if (cancelled) return;
        i += 1;
        setCount(i);
        if (i < text.length) {
          timeoutRef.current = setTimeout(step, CHAR_MS);
        } else {
          onLineDone();
        }
      }
      step();
    }

    typeLine(LINE_1, setCount1, () => {
      timeoutRef.current = setTimeout(() => {
        setCursorLine(2);
        typeLine(LINE_2, setCount2, () => setDone(true));
      }, LINE_PAUSE_MS);
    });

    return () => {
      cancelled = true;
      clearTimeout(timeoutRef.current);
    };
  }, [start]);

  // Reserve final layout space from the start so nothing reflows as text types in.
  return (
    <h1
      className="hero-heading relative z-10 font-pixel leading-snug text-white lg:leading-none"
      aria-label={`${LINE_1} ${LINE_2}`}
    >
      <TypeLine
        text={LINE_1}
        typedCount={start ? count1 : 0}
        showCursor={start && cursorLine === 1 && !done}
      />
      <TypeLine
        text={LINE_2}
        typedCount={start ? count2 : 0}
        showCursor={start && cursorLine === 2 && !done}
        className="mt-2 lg:mt-[15px]"
      />
    </h1>
  );
}

function TypeLine({ text, typedCount, showCursor, className = '' }) {
  // Every character is in the DOM and shaped from the very first paint;
  // "typing" only ever flips an already-rendered glyph's opacity, never
  // creates/removes/mutates text nodes.
  //
  // `whitespace-normal lg:whitespace-pre`: below `lg` this line is allowed
  // to wrap across a couple of rows (see `.hero-heading` in index.css for
  // why mobile needs a larger, non-proportional font-size that no longer
  // guarantees a single-row fit). At `lg` and up it reverts to `pre` — no
  // wrapping — which is what the desktop cqw-proportional sizing relies on.
  return (
    <span aria-hidden="true" className={`block min-h-[1em] whitespace-normal lg:whitespace-pre ${className}`}>
      {[...text].map((ch, i) => (
        <span key={i} style={{ opacity: i < typedCount ? 1 : 0 }}>
          {ch}
        </span>
      ))}
      {showCursor && <BlinkingCursor />}
    </span>
  );
}

function BlinkingCursor() {
  return (
    <span className="ml-1 inline-block h-[0.85em] w-[0.5em] translate-y-[0.1em] animate-pulse bg-white align-middle" />
  );
}
