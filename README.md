# Md Feroz Ahmed — Portfolio

Files:

- `index.html`: the page layout and design. You rarely need to touch it.
- `app.js`: the page behaviour (menus, pages, animations, filters).
- `loader.js`: reads the files in `data/` and then starts `app.js`.
- `data/`: **your content**, one JSON file per part of the site (see below).
- `.pages.yml`: the form definitions for [Pages CMS](https://pagescms.org), so you can edit `data/` and upload pictures without code. Step by step in `EDITING.md` (Banglish).
- `tools/check-data.js`: checks the `data/` files and picture paths before you publish (`node tools/check-data.js`).
- `src/about-card.ts` and `about-card.js`: the About card (typing code, phone and email chips, copy buttons, portrait tilt). `about-card.js` is built from the TypeScript file with `npx -p typescript tsc -p .`; the site uses the built `.js`, so Vercel needs no build step.
- `tsconfig.json`: settings for that TypeScript build.
- `feroz-portrait.jpg`: hero photo. Replace it with a new upright (4:5) photo of the same name. `img/portrait-hd.jpg` is the larger copy used in the About card.
- `img/`: all photos and certificate images. Each has a large file and a `-thumb` copy; a new picture can also be used without a thumb.
- `Md_Feroz_Ahmed_CV.pdf`: the CV behind the "Download CV" button. Replace it with a new file of the same name.
- `fontawesome.min.js`: icons. Do not edit.

## What lives in `data/`

| File | What it controls |
| --- | --- |
| `profile.json` | email, phone, location, CV file name, social links, the "Specialized in" line, GitHub strip settings |
| `kaggle.json` | the Kaggle numbers used all over the site |
| `skills.json` | skill cards (the `groups` decide the filters and the ML, DL, CV pages) |
| `projects.json` | project cards |
| `demos.json` | demo video cards |
| `certificates.json` | certificate cards, including which topic pages they also appear on (`topic_pages`) |
| `education.json`, `leadership.json`, `achievements.json` | the three timelines (text, bullets, photo gallery, certificate buttons) |
| `about.json` | About text, fact cards, focus cards and research interests |

## How to update

Easiest: open Pages CMS (`EDITING.md`), change a form, press Save. Vercel redeploys by itself.

By hand: edit the JSON file on GitHub (pencil icon) or in a text editor, run `node tools/check-data.js`, then push.

- New social link: add an item to `socials` in `profile.json`.
- New project, skill or certificate: copy one item in its file, paste it at the top, edit it.
- In text fields, `**bold**` makes bold text, and `{kaggle.rank}` style words show the numbers from `kaggle.json`.

Page buttons at the top (Home, ML, Deep Learning, Computer Vision, Projects, Kaggle, Certificates, Achievements, Leadership, Education, Contact) each open one page. The ML, Deep Learning and Computer Vision pages fill themselves: a skill or project appears there when its groups contain `ml`, `dl` or `cv`, and a certificate appears there when its `topic_pages` contains that name.

## Deploy on Vercel

1. Create a GitHub repository (for example `feroz-portfolio`) and upload all these files.
2. On vercel.com, sign in with GitHub, choose **Add New → Project**, pick the repository and click **Deploy**.
3. Every later push to GitHub updates the live site.

Live site: https://feroz-portfolio-h82y.vercel.app/


## Keeping the numbers up to date

- **GitHub (automatic):** the "Latest on GitHub" strip under Projects shows your newest public repositories from `github.com/feroz-afm`. On Vercel it reads them through `api/repos.js`, which caches the answer for an hour so GitHub's rate limit never blocks visitors. Nothing to edit. If GitHub is unreachable the strip simply hides itself. Change `github_show` in `data/profile.json` to show more or fewer cards.
- **Kaggle (one place to edit):** Kaggle has no public feed a website can read, so open `data/kaggle.json` (or the Kaggle numbers form in Pages CMS) and change the numbers (rank, notebooks, datasets, medals...). Every place on the site and its hero stats follow that one file. The CV PDF is separate and needs a rebuild.
- Your **Projects cards, Demos and Skills** are edited in `data/projects.json`, `data/demos.json` and `data/skills.json`.

## Colours and background

The page has four colour themes: **Cream** (the default), **Mint**, **Blush** and **Old** (dark). A small pill at the bottom of the page switches between them with one click and the browser remembers the choice (`src/theme.ts`, compiled to `theme.js`; an inline script in `<head>` applies the saved colour before the page paints). Every colour the page uses is read from CSS variables: the default Cream palette is the `:root` block at the top of the `<style>` in `index.html`, and `:root[data-t="lb"]`, `:root[data-t="lc"]` and `:root[data-t="old"]` override it for Mint, Blush and Old. A new palette only means changing those blocks (`--accent`, `--accent2`, `--bg`, the `--ar` / `--ar2` colour triplets, the `--gl1`-`--gl3` background glows, and so on).

The moving background sits in the `.bgfx` layer: three slow glows (`.gl1`, `.gl2`, `.gl3`, their colours are set in the CSS right below `/* animated page background */`), thin vertical lines, a soft light that follows the pointer, and film grain (`.grain`). Remove the `.bgfx` and `.grain` elements to get a plain page. Phones get a lighter version, and people who ask their system for reduced motion get no movement.
