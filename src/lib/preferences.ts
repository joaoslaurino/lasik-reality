/**
 * Inline scripts that restore the reader's saved preferences before the first paint
 * (no flash of the wrong theme or text size). Injected in <head> by the layouts.
 *
 * They must live in a plain module (no "use client"): strings exported from a client module
 * reach server components as client references, not as text.
 */

/** Dark mode: saved choice, otherwise the OS preference. Toggled by ThemeToggle. */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

/** Text size: html[data-font-size] = 1 | 2. Cycled by FontSizeToggle. */
const fontSizeScript = `(function(){try{var s=localStorage.getItem('font-size');if(s==='1'||s==='2')document.documentElement.setAttribute('data-font-size',s);}catch(e){}})();`;

export const preferencesScript = themeScript + fontSizeScript;
