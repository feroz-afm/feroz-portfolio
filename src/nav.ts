/* Menu dropdowns (AI, Projects, Learning). Desktop also opens them on hover through CSS;
   this script handles clicks, touch, the keyboard and the phone menu. */
(() => {
  const groups = Array.from(document.querySelectorAll<HTMLElement>('.dd'));
  if (!groups.length) return;

  function setOpen(group: HTMLElement, open: boolean): void {
    group.classList.toggle('open', open);
    group.querySelector('.dd-btn')?.setAttribute('aria-expanded', String(open));
  }
  function closeAll(except?: HTMLElement): void {
    groups.forEach(g => { if (g !== except) setOpen(g, false); });
  }

  groups.forEach(group => {
    group.querySelector<HTMLButtonElement>('.dd-btn')?.addEventListener('click', e => {
      e.stopPropagation();
      const willOpen = !group.classList.contains('open');
      closeAll(group);
      setOpen(group, willOpen);
    });
    group.querySelectorAll('a').forEach(a => a.addEventListener('click', () => closeAll()));
  });

  document.addEventListener('click', e => {
    if (!(e.target as Element).closest('.dd')) closeAll();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = groups.find(g => g.classList.contains('open'));
    closeAll();
    open?.querySelector<HTMLButtonElement>('.dd-btn')?.focus();
  });
  window.addEventListener('hashchange', () => closeAll());
})();
