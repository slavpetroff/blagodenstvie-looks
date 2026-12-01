// Shared by every look: the "all looks" chip, a demo cart counter, the mobile menu toggle.
(() => {
  const chip = document.createElement('a');
  chip.href = '../';
  chip.textContent = '← Всички варианти';
  chip.style.cssText =
    'position:fixed;left:12px;bottom:12px;z-index:9999;padding:8px 14px;border-radius:999px;' +
    'background:#111;color:#fff;font:500 13px/1 system-ui,sans-serif;text-decoration:none;' +
    'box-shadow:0 4px 16px rgba(0,0,0,.25);opacity:.85';
  document.body.appendChild(chip);

  let count = 0;
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault();
      count += 1;
      document.querySelectorAll('[data-cart-count]').forEach((el) => (el.textContent = count));
    }
    if (e.target.closest('[data-menu-toggle]')) {
      document.querySelectorAll('[data-menu]').forEach((el) => el.classList.toggle('is-open'));
    }
  });
})();
