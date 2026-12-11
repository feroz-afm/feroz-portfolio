"use strict";
/* Menu dropdowns (AI, Projects, Learning). Desktop also opens them on hover through CSS;
   this script handles clicks, touch, the keyboard and the phone menu. */
(() => {
    const groups = Array.from(document.querySelectorAll('.dd'));
    if (!groups.length)
        return;
    function setOpen(group, open) {
        var _a;
        group.classList.toggle('open', open);
        (_a = group.querySelector('.dd-btn')) === null || _a === void 0 ? void 0 : _a.setAttribute('aria-expanded', String(open));
    }
    function closeAll(except) {
        groups.forEach(g => { if (g !== except)
            setOpen(g, false); });
    }
    groups.forEach(group => {
        var _a;
        (_a = group.querySelector('.dd-btn')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', e => {
            e.stopPropagation();
            const willOpen = !group.classList.contains('open');
            closeAll(group);
            setOpen(group, willOpen);
        });
        group.querySelectorAll('a').forEach(a => a.addEventListener('click', () => closeAll()));
    });
    document.addEventListener('click', e => {
        if (!e.target.closest('.dd'))
            closeAll();
    });
    document.addEventListener('keydown', e => {
        var _a;
        if (e.key !== 'Escape')
            return;
        const open = groups.find(g => g.classList.contains('open'));
        closeAll();
        (_a = open === null || open === void 0 ? void 0 : open.querySelector('.dd-btn')) === null || _a === void 0 ? void 0 : _a.focus();
    });
    window.addEventListener('hashchange', () => closeAll());
})();
