// Above the design width the page grows a little and the layout stretches for the rest, so it fills the screen without looking zoomed.
(() => {
  const BASE = 1440, MAX = 2560;
  const fit = () => {
    const w = window.innerWidth;
    document.documentElement.style.zoom = w > BASE ? Math.sqrt(Math.min(w, MAX) / BASE) : '';
  };
  fit();
  window.addEventListener('resize', fit);
})();
