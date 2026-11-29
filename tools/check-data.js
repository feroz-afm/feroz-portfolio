#!/usr/bin/env node
/* Checks the files in /data before you publish: valid JSON, required fields filled in, and every picture exists.
   Run it with:  node tools/check-data.js   (needs Node.js; nothing to install) */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let problems = 0, notes = 0;
const bad = (file, where, msg) => { problems++; console.log('PROBLEM  ' + file + ' ' + where + ': ' + msg); };
const note = (file, where, msg) => { notes++; console.log('note     ' + file + ' ' + where + ': ' + msg); };

function load(name) {
  const file = 'data/' + name + '.json';
  try { return [file, JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'))]; }
  catch (e) { bad(file, '', 'cannot be read as JSON (' + e.message + ')'); return [file, null]; }
}
const exists = p => fs.existsSync(path.join(root, String(p).replace(/^\//, '')));
function pic(file, where, p, required) {
  if (!p) { if (required) bad(file, where, 'picture is empty'); return; }
  if (!exists(p)) bad(file, where, 'picture not found: ' + p);
}
function need(file, where, obj, keys) {
  keys.forEach(k => { if (obj[k] === undefined || obj[k] === null || obj[k] === '') bad(file, where, 'missing "' + k + '"'); });
}

let [f, d] = load('profile');
if (d) need(f, '', d, ['name', 'email', 'phone_display', 'phone_international', 'location', 'cv_file', 'github_user']);
if (d && d.cv_file && !exists(d.cv_file)) bad(f, 'cv_file', 'file not found: ' + d.cv_file);
if (d) (d.socials || []).forEach((s, i) => need(f, 'socials #' + (i + 1), s, ['label', 'icon', 'url']));

[f, d] = load('kaggle');
if (d) need(f, '', d, ['rank', 'total', 'best', 'notebooks', 'medals', 'datasets', 'upvotes', 'competitions', 'updated']);

[f, d] = load('skills');
if (d) d.forEach((s, i) => need(f, '#' + (i + 1) + ' ' + (s.name || ''), s, ['name', 'icon', 'groups']));

[f, d] = load('projects');
if (d) d.forEach((p, i) => {
  const w = '#' + (i + 1) + ' ' + (p.title || '');
  need(f, w, p, ['title', 'tag', 'groups', 'color', 'icon', 'description', 'stack']);
  pic(f, w, p.image, false);
});

[f, d] = load('demos');
if (d) d.forEach((x, i) => { const w = '#' + (i + 1) + ' ' + (x.title || ''); need(f, w, x, ['title', 'desc', 'url']); pic(f, w, x.thumb, false); });

[f, d] = load('certificates');
if (d) d.forEach((c, i) => {
  const w = '#' + (i + 1) + ' ' + (c.title || '');
  need(f, w, c, ['group', 'icon', 'organization', 'title', 'date', 'learned']);
  if (c.image) { pic(f, w, c.image, true); pic(f, w, c.thumb, false); }
  else if (c.file_name) {
    pic(f, w, 'img/cert-' + c.file_name + '.jpg', true);
    pic(f, w, 'img/cert-' + c.file_name + '-thumb.jpg', true);
  }
  if (c.image && !c.thumb) note(f, w, 'no small version, so the big image is also used in the list (fine, but a smaller file loads faster)');
  if (!c.coursera_verify_id && !c.link_url && (c.image || c.file_name)) note(f, w, 'no verification or link shown');
});

['education', 'leadership', 'achievements'].forEach(name => {
  [f, d] = load(name);
  if (!d) return;
  d.forEach((it, i) => {
    const w = '#' + (i + 1) + ' ' + (it.title || '');
    need(f, w, it, ['date', 'title']);
    (it.photos || []).forEach((p, k) => { pic(f, w + ' photo ' + (k + 1), p.image, true); pic(f, w + ' photo ' + (k + 1), p.thumb, false); if (!p.alt) bad(f, w + ' photo ' + (k + 1), 'missing description'); if (p.image && !p.thumb) note(f, w + ' photo ' + (k + 1), 'no small version, so the big image is also used in the card (a smaller file loads faster)'); });
    (it.buttons || []).forEach((b, k) => {
      const bw = w + ' button ' + (k + 1);
      need(f, bw, b, ['label']);
      if (!b.image && !b.url) bad(f, bw, 'needs an image or a link');
      if (b.image) pic(f, bw, b.image, true);
    });
  });
});

[f, d] = load('about');
if (d) need(f, '', d, ['heading', 'paragraphs', 'facts', 'focus', 'research_heading', 'research_tags']);

console.log(problems ? '\n' + problems + ' problem(s) to fix before publishing.' : '\nAll data files look good.' + (notes ? ' (' + notes + ' note(s) above are only hints.)' : ''));
process.exit(problems ? 1 : 0);
