// Use the device theme until a visitor selects an override.
(() => {
  const root = document.documentElement;
  const preference = matchMedia('(prefers-color-scheme: dark)');
  let override;
  try { override = localStorage.getItem('theme'); } catch {}
  function update() {
    const dark = override === 'dark' || (override !== 'light' && preference.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    document.getElementById('theme')?.setAttribute('aria-pressed', String(dark));
  }
  update();
  preference.addEventListener('change', update);
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme');
    button.hidden = false;
    update();
    button.addEventListener('click', () => {
      override = root.dataset.theme === 'dark' ? 'light' : 'dark';
      update();
      try { localStorage.setItem('theme', override); } catch {}
    });
  });
})();
