// Runs in <head> before first paint. Plain strings only (no "use client" here).
export const themeScript =
  "try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}";
