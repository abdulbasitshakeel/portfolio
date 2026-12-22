export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

export const THEME_META_COLORS: Record<Theme, string> = {
  light: "#F7F3EA",
  dark: "#262420",
};

/**
 * Inline, render-blocking script for <head>: applies the saved theme (or the OS
 * preference on a first visit) before first paint, so there is no light/dark flash.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=null;try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}var r=document.documentElement;r.dataset.theme=t;r.style.colorScheme=t;var c=t==="dark"?"${THEME_META_COLORS.dark}":"${THEME_META_COLORS.light}";var m=document.querySelectorAll('meta[name="theme-color"]');for(var i=0;i<m.length;i++){m[i].setAttribute("content",c)}}catch(e){}})();`;
