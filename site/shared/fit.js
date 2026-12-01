// Above the design width the whole page grows with the window, so it always fills the screen.
(() => {
  const BASE = 1440, MAX = 2560;
  const fit = () => {
    const w = window.innerWidth;
    document.documentElement.style.zoom = w > BASE ? Math.min(w, MAX) / BASE : '';
  };
  fit();
  window.addEventListener('resize', fit);
})();
