"use strict";
/* About card (the code window, the portrait and the phone / email chips in the About section).
   - types the code in when the card scrolls into view (skipped for people who prefer reduced motion)
   - fills the phone and email chips from the site data, so Pages CMS edits show up here too
   - copies the phone or email when its small copy button is pressed
   - tilts the portrait a little while the pointer moves over it (mouse and trackpad only)
   Source: src/about-card.ts. Rebuild about-card.js with:  npx -p typescript tsc -p .  */
(() => {
    'use strict';
    const card = document.querySelector('.abn');
    if (!card)
        return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    /* ---------- typing ---------- */
    const SECONDS_PER_CHARACTER = 0.02;
    const PAUSE_BETWEEN_LINES = 0.07;
    function prepareTyping() {
        const lines = card.querySelectorAll('.cl .tx');
        let delay = 0.3;
        lines.forEach((line) => {
            var _a;
            const length = Math.max(((_a = line.textContent) !== null && _a !== void 0 ? _a : '').length, 1);
            const duration = length * SECONDS_PER_CHARACTER;
            line.style.setProperty('--n', String(length));
            line.style.setProperty('--t', duration.toFixed(2) + 's');
            line.style.setProperty('--d', delay.toFixed(2) + 's');
            delay += duration + PAUSE_BETWEEN_LINES;
        });
        card.style.setProperty('--end', delay.toFixed(2) + 's');
        card.classList.add('js');
        const start = () => card.classList.add('go');
        if (!('IntersectionObserver' in window)) {
            start();
            return;
        }
        const watcher = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                start();
                watcher.disconnect();
            }
        }, { threshold: 0.35 });
        watcher.observe(card);
    }
    if (!reduceMotion)
        prepareTyping();
    function chipFor(kind) {
        return card.querySelector(`.abn-chip[data-contact="${kind}"]`);
    }
    function fillChip(kind, label, href, copyText) {
        const chip = chipFor(kind);
        if (!chip || !label)
            return;
        const link = chip.querySelector('a');
        const text = chip.querySelector('.abn-val');
        if (link)
            link.href = href;
        if (text)
            text.textContent = label;
        chip.dataset.copy = copyText;
    }
    function addCopyButton(kind, noun) {
        const chip = chipFor(kind);
        if (!chip || chip.querySelector('.abn-copy'))
            return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'abn-copy';
        button.setAttribute('aria-label', `Copy ${noun}`);
        button.dataset.tip = 'Copied';
        button.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i>';
        button.addEventListener('click', () => {
            var _a;
            const value = (_a = chip.dataset.copy) !== null && _a !== void 0 ? _a : '';
            if (!value)
                return;
            copyToClipboard(value).then(() => {
                button.classList.add('done');
                window.setTimeout(() => button.classList.remove('done'), 1400);
            });
        });
        chip.appendChild(button);
    }
    function copyToClipboard(value) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(value);
        }
        return new Promise((resolve) => {
            const area = document.createElement('textarea');
            area.value = value;
            area.setAttribute('readonly', '');
            area.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
            document.body.appendChild(area);
            area.select();
            try {
                document.execCommand('copy');
            }
            catch (error) {
                /* nothing else to try */
            }
            area.remove();
            resolve();
        });
    }
    function applyProfile(profile) {
        if (profile.phoneDisplay && profile.phoneIntl) {
            fillChip('phone', profile.phoneDisplay, `tel:+${profile.phoneIntl}`, `+${profile.phoneIntl}`);
        }
        if (profile.email) {
            fillChip('email', profile.email, `mailto:${profile.email}`, profile.email);
        }
    }
    addCopyButton('phone', 'phone number');
    addCopyButton('email', 'email address');
    /* the site data may already be there (data.js) or arrive a moment later (loader.js) */
    if (typeof PROFILE !== 'undefined' && PROFILE) {
        applyProfile(PROFILE);
    }
    else {
        document.addEventListener('site-data-ready', () => {
            if (typeof PROFILE !== 'undefined' && PROFILE)
                applyProfile(PROFILE);
        }, { once: true });
    }
    /* until then the chips keep the numbers written in the HTML */
    ['phone', 'email'].forEach((kind) => {
        const chip = chipFor(kind);
        const link = chip && chip.querySelector('a');
        if (chip && link && !chip.dataset.copy) {
            chip.dataset.copy = kind === 'email' ? link.href.replace(/^mailto:/, '') : link.href.replace(/^tel:/, '');
        }
    });
    /* ---------- portrait tilt ---------- */
    const photo = card.querySelector('.abn-photo');
    if (photo && canHover && !reduceMotion) {
        const MAX_TILT = 6;
        photo.addEventListener('pointermove', (event) => {
            const box = photo.getBoundingClientRect();
            const x = (event.clientX - box.left) / box.width - 0.5;
            const y = (event.clientY - box.top) / box.height - 0.5;
            photo.style.setProperty('--ry', (x * MAX_TILT * 2).toFixed(2) + 'deg');
            photo.style.setProperty('--rx', (-y * MAX_TILT * 2).toFixed(2) + 'deg');
        });
        photo.addEventListener('pointerleave', () => {
            photo.style.removeProperty('--rx');
            photo.style.removeProperty('--ry');
        });
    }
})();
