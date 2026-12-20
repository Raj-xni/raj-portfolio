import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Self-hosted fonts (no Google Fonts CDN round-trip): Audiowide for the
// wordmark, Bitcount Grid Single for headings/nav/numerals, Inter for body
// text.
//
// Bitcount Grid Single is loaded as a STATIC weight-400 face
// (@fontsource/bitcount-grid-single), not the variable font
// (@fontsource-variable/...). Figma only ever uses this font at its
// default weight with every variation axis (CRSV/ELSH/ELXP) at 0 — i.e.
// the plain, non-varied design — so nothing is lost by using the
// pre-instantiated static face instead of the variable one. This also
// fixed a real rendering bug: with the variable font, this dot-matrix
// "grid" typeface would intermittently render a cluster of glyphs as
// garbled/overlapping dots (seen in real Chromium and Chromium-based
// browsers, not just headless screenshots) a little past where a
// paint/typing pause had happened — a Skia/Chromium glyph-atlas issue
// specific to instancing complex multi-contour glyphs from a variable
// font. A static, already-instanced font file doesn't go through that
// code path at all.
import '@fontsource/audiowide/index.css';
import '@fontsource/bitcount-grid-single/400.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
