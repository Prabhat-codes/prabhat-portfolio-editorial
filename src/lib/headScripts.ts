// Runs in <head> before first paint. Plain strings only (no "use client" here).
export const themeScript =
  "try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}";

// Without JavaScript, fade-in elements would stay invisible: show everything.
export const noscriptStyle = `<style>[style^="opacity:0;"],[style*=";opacity:0;"],[style$=";opacity:0"],[style="opacity:0"]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}</style>`;
