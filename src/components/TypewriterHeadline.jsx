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
// reference. That keeps each line to exactly one row at every viewport
// width instead of re-wrapping into four lines on narrow screens.
const FONT_SIZE = 'clamp(22px, 5.711cqw, 49px)';

/**
 * Types LINE_1 then LINE_2 out character by character. Starts only once
 * `start` is true (i.e. once the intro/nav animation has finished).
 *
 * Accessibility: the full text is always present via aria-label on the
 * container; the animated, partially-typed spans are aria-hidden so screen
 * readers get the complete headline immediately rather than nothing.
 */
export default function TypewriterHeadline({ start }) {
  const [typed1, setTyped1] = useState('');
  const [typed2, setTyped2] = useState('');
  const [cursorLine, setCursorLine] = useState(1);
  const [done, setDone] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!start) return;

    let cancelled = false;

    function typeLine(text, setText, onLineDone) {
      let i = 0;
      function step() {
        if (cancelled) return;
        i += 1;
        setText(text.slice(0, i));
        if (i < text.length) {
          timeoutRef.current = setTimeout(step, CHAR_MS);
        } else {
          onLineDone();
        }
      }
      step();
    }

    typeLine(LINE_1, setTyped1, () => {
      timeoutRef.current = setTimeout(() => {
        setCursorLine(2);
        typeLine(LINE_2, setTyped2, () => setDone(true));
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
      className="font-pixel leading-none text-white"
      style={{ fontSize: FONT_SIZE }}
      aria-label={`${LINE_1} ${LINE_2}`}
    >
      <span aria-hidden="true" className="block min-h-[1em] whitespace-nowrap">
        {typed1}
        {start && cursorLine === 1 && !done && <BlinkingCursor />}
      </span>
      <span
        aria-hidden="true"
        className="mt-[15px] block min-h-[1em] whitespace-nowrap"
      >
        {typed2}
        {start && cursorLine === 2 && !done && <BlinkingCursor />}
      </span>
    </h1>
  );
}

function BlinkingCursor() {
  return (
    <span className="ml-1 inline-block h-[0.85em] w-[0.5em] translate-y-[0.1em] animate-pulse bg-white align-middle" />
  );
}
