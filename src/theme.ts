/* Colour switcher: Cream (default), Mint, Blush and Old.
   The choice is saved in this browser, and an inline script in <head> applies it before the page paints. */
(() => {
  type Theme = 'la' | 'lb' | 'lc' | 'old';
  const KEY = 'feroz-theme';
  const THEMES: Record<Theme, string> = { la: '#f8f5ef', lb: '#f2f8f4', lc: '#fbf3f6', old: '#060a13' };
  const root = document.documentElement;
  const box = document.querySelector<HTMLElement>('.tsw');
  if (!box) return;
  const buttons = Array.from(box.querySelectorAll<HTMLButtonElement>('button[data-t]'));
  const isTheme = (v: string | null): v is Theme => v !== null && Object.prototype.hasOwnProperty.call(THEMES, v);

  function current(): Theme {
    const t = root.getAttribute('data-t');
    return isTheme(t) ? t : 'la';
  }

  function paint(t: Theme): void {
    root.setAttribute('data-t', t);
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === t)));
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) meta.content = THEMES[t];
  }

  function choose(t: Theme): void {
    if (t === current()) return;
    root.classList.add('tfade');
    paint(t);
    window.setTimeout(() => root.classList.remove('tfade'), 450);
    try { localStorage.setItem(KEY, t); } catch (e) { /* private mode: the choice just is not remembered */ }
    document.dispatchEvent(new CustomEvent('themechange', { detail: t }));
  }

  buttons.forEach(b => b.addEventListener('click', () => { const t = b.dataset.t ?? null; if (isTheme(t)) choose(t); }));
  paint(current());
})();
