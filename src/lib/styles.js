// Shared style fragments pulled verbatim (values, not vibes) from Figma's
// get_design_context output for this file, so every "glass card" surface —
// the nav pill, project card placeholders, and the About placeholder card —
// stays in sync with the design system's single "border" effect style
// (5-layer drop shadow + 25px background blur) instead of each component
// re-approximating it slightly differently.

// Figma "border" effect style: 5 stacked drop shadows + background blur(25).
// Reproduced as a CSS box-shadow list (drop-shadow() can't stack via comma,
// box-shadow can) so the stacked-shadow look actually renders.
export const GLASS_SHADOW =
  'shadow-[-20px_68px_10px_0px_rgba(0,0,0,0),-13px_43px_9px_0px_rgba(0,0,0,0.03),-7px_24px_7.5px_0px_rgba(0,0,0,0.04),-3px_11px_5.5px_0px_rgba(0,0,0,0.08),-1px_3px_3px_0px_rgba(0,0,0,0.08)]';

// backdrop-blur-[12.5px] matches the "background blur: 25" effect at 2x
// export scale, i.e. the raw 25px radius halved for CSS backdrop-filter.
export const GLASS_BLUR = 'backdrop-blur-[12.5px]';

// Project card / About placeholder card background gradient, as given by
// get_design_context for Rectangle 7 (94:69) — near-black top-left fading
// to transparent toward the bottom-right.
export const CARD_GRADIENT =
  'linear-gradient(-0.8837910403098448deg, rgb(13,13,13) 0.76639%, rgba(142,142,142,0) 133.33%)';

// About placeholder card uses a very slightly different angle per its own
// node (103:15), kept distinct for fidelity.
export const ABOUT_CARD_GRADIENT =
  'linear-gradient(-0.7490444803778757deg, rgb(13,13,13) 0.76639%, rgba(142,142,142,0) 133.33%)';
