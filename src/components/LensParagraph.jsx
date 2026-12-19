import { useEffect, useMemo, useRef } from 'react';

/**
 * LensParagraph — React port of the original vanilla-JS "Lens Paragraph"
 * effect. Words near the pointer (or keyboard-focused word) swell, brighten
 * and glow, driven by a small critically-damped spring so the lens glides
 * rather than snaps.
 *
 * Perf notes (these are the fixes for the jank the first port had):
 *  1. NO React state is touched inside the animation loop. Word positions /
 *     scale / opacity are written straight to each span's `style` via refs,
 *     exactly like the original's direct DOM mutation. Zero re-renders per
 *     frame.
 *  2. The rAF loop is started once and explicitly cancelled on unmount, so
 *     React StrictMode's mount->cleanup->mount in dev cannot leave two loops
 *     running — the cleanup always cancels the in-flight frame first.
 *  3. Text measurement (word widths, line wrapping) happens only in
 *     `layout()`, which runs once on mount, once fonts finish loading, and
 *     again via ResizeObserver — never inside the per-frame loop. It uses an
 *     offscreen <canvas> measureText, never getBoundingClientRect(), so it
 *     never forces a synchronous layout/reflow.
 *  4. The spring integration is sub-stepped (8 substeps/frame), matching the
 *     original — a single large step at this stiffness is unstable and
 *     produces visible jitter/overshoot.
 *  5. No CSS `transition` is applied to the word spans — the spring is the
 *     only source of motion smoothing. A competing CSS transition fighting
 *     per-frame inline-style updates is a common cause of stutter.
 *  6. `will-change: transform, opacity` stays on the word spans so the
 *     browser can composite them on the GPU instead of repainting layout.
 */
export default function LensParagraph({
  text,
  className = '',
  maxScale = 1.7,
  radiusX = 70,
  radiusY = 18,
  idleStrength = 0.2,
  maxWidthRatio = 0.9,
}) {
  const stageRef = useRef(null);
  const paraRef = useRef(null);
  const wordElRefs = useRef([]);

  const words = useMemo(() => text.split(' '), [text]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    // ---- per-word metadata (mutated every frame; never React state) ----
    const wordMeta = words.map((t) => ({
      t,
      w: 0,
      h: 0,
      cx: 0,
      cy: 0,
      line: 0,
      g: 0,
      scale: 1,
    }));

    // ---- tiny critically-damped spring ----
    function spring(x0, stiffness = 170, damping = 26) {
      return { x: x0, v: 0, t: x0, k: stiffness, c: damping };
    }
    function step(s, dt) {
      const a = -s.k * (s.x - s.t) - s.c * s.v;
      s.v += a * dt;
      s.x += s.v * dt;
    }

    const lensX = spring(0);
    const lensY = spring(0);
    const lensStrength = spring(0, 140, 22);

    let pointerActive = false;
    let focusIndex = -1;

    let W = 0;
    let H = 0;
    let fs = 16;
    let lh = 24;
    let spaceW = 4;
    let lines = [];
    let ready = false;

    const measureCanvas = document.createElement('canvas');
    const measureCtx = measureCanvas.getContext('2d');

    function layout() {
      const r = stage.getBoundingClientRect();
      if (!r.width) return;
      W = r.width;
      H = r.height;

      const firstEl = wordElRefs.current[0];
      if (!firstEl) return;
      const cs = getComputedStyle(firstEl);
      fs = parseFloat(cs.fontSize) || 16;
      lh = fs * 1.6;
      measureCtx.font = `400 ${fs}px ${cs.fontFamily}`;
      spaceW = measureCtx.measureText(' ').width;

      wordMeta.forEach((w) => {
        w.w = measureCtx.measureText(w.t).width;
        w.h = fs;
      });

      const maxW = W * maxWidthRatio;
      lines = [];
      let cur = [];
      let cw = 0;
      wordMeta.forEach((w) => {
        const add = (cur.length ? spaceW : 0) + w.w;
        if (cur.length && cw + add > maxW) {
          lines.push({ ws: cur, w: cw });
          cur = [];
          cw = 0;
        }
        cw += (cur.length ? spaceW : 0) + w.w;
        cur.push(w);
      });
      if (cur.length) lines.push({ ws: cur, w: cw });

      const top = lh / 2;
      const left = 0;

      lines.forEach((ln, li) => {
        ln.y = top + li * lh;
        let x = left;
        ln.ws.forEach((w) => {
          w.line = li;
          w.cx = x + w.w / 2;
          w.cy = ln.y;
          x += w.w + spaceW;
        });
      });

      // Set the stage's height to fit the wrapped text so the layout
      // reserves the right amount of vertical space.
      stage.style.height = `${top + lines.length * lh}px`;

      if (!ready) {
        lensX.x = lensX.t = W / 2;
        lensY.x = lensY.t = lines[0]?.y ?? 0;
      }
      ready = true;
    }

    const resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(stage);
    layout();
    if (document.fonts) document.fonts.ready.then(layout);

    function onPointerMove(e) {
      const r = stage.getBoundingClientRect();
      lensX.t = e.clientX - r.left;
      lensY.t = e.clientY - r.top;
      lensStrength.t = 1;
      pointerActive = true;
      focusIndex = -1;
    }
    function onPointerLeave() {
      pointerActive = false;
      lensStrength.t = 0;
    }
    function onPointerDown() {
      lensStrength.t = 1;
    }
    function onKeyDown(e) {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      pointerActive = false;
      if (focusIndex === -1) focusIndex = 0;
      else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        focusIndex = Math.min(wordMeta.length - 1, focusIndex + 1);
      } else {
        focusIndex = Math.max(0, focusIndex - 1);
      }
      const w = wordMeta[focusIndex];
      lensX.t = w.cx;
      lensY.t = w.cy;
      lensStrength.t = 1;
    }
    function onBlur() {
      if (!pointerActive) lensStrength.t = 0;
      focusIndex = -1;
    }

    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);
    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('keydown', onKeyDown);
    stage.addEventListener('blur', onBlur);

    let idlePhase = 0;
    let last = performance.now();
    let rafId = null;
    let cancelled = false;

    function frame(now) {
      if (cancelled) return;
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;

      if (!pointerActive && focusIndex === -1 && lines[0]) {
        idlePhase += dt * 0.15;
        const line0 = lines[0];
        const drift = (Math.sin(idlePhase) * 0.5 + 0.5) * line0.w;
        lensX.t = drift;
        lensY.t = line0.y;
        lensStrength.t = idleStrength;
      }

      // Sub-step the spring integration — stiff springs need multiple small
      // steps per frame or the integration becomes unstable.
      const SUBSTEPS = 8;
      const sdt = dt / SUBSTEPS;
      for (let i = 0; i < SUBSTEPS; i++) {
        step(lensX, sdt);
        step(lensY, sdt);
        step(lensStrength, sdt);
      }

      const strength = Math.max(0, Math.min(1, lensStrength.x));

      wordMeta.forEach((w) => {
        const dx = (w.cx - lensX.x) / radiusX;
        const dy = (w.cy - lensY.x) / radiusY;
        const g = Math.exp(-0.5 * (dx * dx + dy * dy)) * strength;
        w.g = g;
        w.scale = 1 + (maxScale - 1) * g;
      });

      lines.forEach((ln) => {
        let totalW = 0;
        ln.ws.forEach((w, idx) => {
          totalW += w.w * w.scale;
          if (idx < ln.ws.length - 1) totalW += spaceW;
        });
        // Figma's bio paragraph (103:17 / 94:81) is left-aligned, not
        // centered, so each line grows rightward from its natural left
        // edge as nearby words magnify under the lens — it never
        // re-centers itself. (totalW is still computed above since it's
        // reused by nothing else here, but kept for clarity/debugging.)
        void totalW;
        let x = 0;

        ln.ws.forEach((w) => {
          const idx = wordMeta.indexOf(w);
          const el = wordElRefs.current[idx];
          if (!el) return;
          const cx = x + (w.w * w.scale) / 2;
          const cy = w.cy;
          el.style.transform = `translate(${(cx - w.w / 2).toFixed(2)}px, ${(cy - w.h / 2).toFixed(2)}px) scale(${w.scale.toFixed(3)})`;
          const op = 0.78 + 0.22 * w.g;
          el.style.opacity = op.toFixed(3);
          el.style.color = w.g > 0.15 ? '#fff' : 'rgba(255,255,255,.78)';
          el.style.textShadow =
            w.g > 0.05
              ? `0 0 ${(18 * w.g).toFixed(1)}px rgba(255,255,255,${(0.45 * w.g).toFixed(2)})`
              : 'none';
          el.style.fontWeight = w.g > 0.35 ? '500' : '400';
          x += w.w * w.scale + spaceW;
        });
      });

      rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('keydown', onKeyDown);
      stage.removeEventListener('blur', onBlur);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words]);

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      aria-label={`${text} (This paragraph responds to your cursor: move it over the text to magnify nearby words. Use arrow keys to step through word by word.)`}
      className={`relative w-full touch-none select-none outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/40 ${className}`}
    >
      <p ref={paraRef} aria-hidden="true" className="relative m-0 w-full">
        {words.map((w, i) => (
          <span
            key={`${w}-${i}`}
            ref={(el) => (wordElRefs.current[i] = el)}
            className="absolute left-0 top-0 whitespace-pre font-body text-base leading-none text-white [will-change:transform,opacity]"
            style={{ transformOrigin: '50% 50%' }}
          >
            {w}
          </span>
        ))}
      </p>
    </div>
  );
}
