import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Self-hosted fonts (no Google Fonts CDN round-trip): Audiowide for the
// wordmark, Bitcount Grid Single for headings/nav/numerals, Inter for body
// text. Using the package's default (weight-axis-only) entry point rather
// than full.css: full.css registers a dozen separate single-axis @font-face
// files (crsv-only, elxp-only, elsh-only, slnt-only, "full", "standard",
// ...) under the same family name with overlapping unicode-range values,
// and letting the browser arbitrate between them mid-run caused visible
// glyph-overlap rendering glitches at small sizes. Figma's CRSV/ELSH/ELXP
// settings are all 0 anyway — each axis's default/off state — so no
// variation-settings override or extra axis files are actually needed.
import '@fontsource/audiowide/index.css';
import '@fontsource-variable/bitcount-grid-single/wght.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
