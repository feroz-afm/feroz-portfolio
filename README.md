# Md Feroz Ahmed — Portfolio

Files:

- `index.html` — the page layout and design. You rarely need to touch it.
- `data.js` — **your content**: email, phone, social links (GitHub, LinkedIn, Kaggle, Facebook, Telegram, WhatsApp, Coursera), the typing roles, skills and projects. Edit this to update the site.
- `feroz-portrait.jpg` — profile photo. Replace it with a new upright (4:5) photo of the same name.
- `img/` — event photos (ICPC Preliminary 2026). Add more photos here; each has a large file and a `-thumb` copy.
- `Md_Feroz_Ahmed_CV.pdf` — the CV behind the "Download CV" button. Replace it with a new file of the same name.
- `fontawesome.min.js` — icons. Do not edit.

## How to update

1. Open `data.js` in a text editor (VS Code or Notepad).
2. Change the text inside the quotes. Keep the commas and brackets as they are.
   - New social link: copy one line in `socials` and change label, icon and url.
   - New project: copy one `{ ... },` block in `PROJECTS`, paste it at the top, edit it.
   - New skill: copy one `["...", "...", "..."],` line in `SKILLS`.
3. Save, open `index.html` in a browser to check, then push to GitHub. Vercel redeploys automatically.

Text in other sections (About, Kaggle numbers, Certifications, Education, Leadership, Research interests) lives in `index.html`: search for the words you want to change and edit them there. The site works like a few pages: the buttons at the top (Home, ML, Deep Learning, Computer Vision, Projects, Kaggle, Certificates, Achievements, Leadership, Education, Contact) each open one page. Education, Leadership and Achievements are three separate sections in `index.html` (`id="education"`, `id="leadership"`, `id="achievements"`), each with its own `<div class="tl">` timeline: move a `tl-item` block from one to another to change where it shows.

The ML, Deep Learning and Computer Vision pages fill themselves: skills and projects appear there when their category in `data.js` contains `ml`, `dl` or `cv`, and the certificates come from the `TOPICS` list in the script at the bottom of `index.html` (the `certs` keys).

## Deploy on Vercel

1. Create a GitHub repository (for example `feroz-portfolio`) and upload all these files.
2. On vercel.com, sign in with GitHub, choose **Add New → Project**, pick the repository and click **Deploy**.
3. Every later push to GitHub updates the live site.

Live site: https://feroz-portfolio-h82y.vercel.app/


## Keeping the numbers up to date

- **GitHub (automatic):** the "Latest on GitHub" strip under Projects shows your newest public repositories from `github.com/feroz-afm`. On Vercel it reads them through `api/repos.js`, which caches the answer for an hour so GitHub's rate limit never blocks visitors. Nothing to edit. If GitHub is unreachable the strip simply hides itself. Change `GITHUB_SHOW` in `data.js` to show more or fewer cards.
- **Kaggle (one place to edit):** Kaggle has no public feed a website can read, so open `data.js`, find `KAGGLE`, and change the numbers (rank, notebooks, datasets, medals...). Every place on the site and its hero stats follow that one line. The CV PDF is separate and needs a rebuild.
- Your **Projects cards, Demos and Skills** are still edited in `data.js` (`PROJECTS`, `DEMOS`, `SKILLS`).

## Colours and background

The look is a light mint palette. Every colour the page uses is read from the `:root` block at the top of the `<style>` in `index.html`, so a new palette only means changing that block (`--accent`, `--accent2`, `--bg`, the `--ar` / `--ar2` colour triplets, and so on).

The moving background sits in the `.bgfx` layer: three slow glows (`.gl1`, `.gl2`, `.gl3`, their colours are set in the CSS right below `/* animated page background */`), thin vertical lines and a soft light that follows the pointer. Film grain is its own element (`.grain`).

Phones get a lighter version of the background, and people who ask their system for reduced motion get no movement at all.

Remove the `.bgfx` and `.grain` elements to get a plain page.
