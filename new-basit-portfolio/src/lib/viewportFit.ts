/**
 * Desktop proportional fit factor for section content (see globals.css).
 *
 * The composition is designed for a 1376x700 content area (a ~1440-wide laptop
 * minus the 64px rail). Content scales linearly with the tighter of viewport
 * width / height, so it keeps the same proportions on every desktop
 * screen AND at every browser zoom level: at 110% / 125% the CSS viewport
 * shrinks and the content scales down by the same amount; at 80% it grows back.
 * The net physical size therefore matches 100%. Width alone never shrinks content
 * below 0.85, so 4:3 screens (e.g. a 1024x768 tablet in landscape) keep readable
 * text and reflow instead. Mobile / tablet (<1024px) use 1.
 */
export const VIEWPORT_FIT_SCRIPT = `(function(){function f(){var w=window.innerWidth,h=window.innerHeight,v=1;if(w>=1024){var hr=h/700,wr=Math.max((w-64)/1376,0.85);v=Math.min(hr,wr);v=Math.max(0.6,Math.min(2,Math.round(v*1000)/1000))}document.documentElement.style.setProperty("--fit",String(v))}window.__applyFit=f;f();window.addEventListener("resize",f)})();`;
