# Code charai site edit korar guide

Site-er shob content ekhon `data/` folder-er JSON file-e ache. Tumi form diye edit korte parbe, kono code lagbe na.

## Ekbar setup (5 minute)

1. https://pagescms.org e jao, **Sign in with GitHub** koro.
2. Pages CMS jodi GitHub app install korte bole, `feroz-afm/feroz-portfolio` repo-ta select kore install koro.
3. Repo-te click koro, branch hishebe **main** nao.
4. Left menu-te ei section gulo dekhbe: Contact and links, Kaggle numbers, Skills, Projects, Demo videos, Certificates, Education, Leadership, Achievements, About and research.

## Notun certificate add

1. **Certificates** kholo, **Add an entry** chap.
2. Title, Issued by, Date, What I learned likho.
3. **Certificate image** field-e chobi upload koro (JPG, 300 KB-er niche hole site fast thake).
4. Coursera certificate hole **Coursera verification id** dao. Onno certificate hole **Link text** ar **Link address** dao.
5. ML, Deep Learning ba Computer Vision page-e dekhate chaile **Also show on these pages**-e `ml`, `dl` ba `cv` likho.
6. **Save** chap. Ei save-ta GitHub-e tomar nijer commit hoye jabe, ar proy 1 minute-e Vercel live site update kore dibe.

## Achievement, Leadership ba Education-e notun card

**Achievements** (ba Leadership, Education) kholo, **Add an entry** chap, tarpor:

- **Date text**: jemon `Nov 2026 · Runner-Up`.
- **Title** ar **Text** likho.
- **Gold style** on korle award-er sonali rong hobe.
- **Bullet points**-e ek ekta kore point dao.
- **Photos**-e **Add an entry** diye chobi upload koro, ar ekta chhoto description likho. Chobi tap korle boro hoye khole.
- **Buttons**-e certificate-er chobi dile "viewer" khole, **Link** dile web page khole.

Leadership-er jei entry-te chobi nai (jemon General Secretary, Treasurer), oikhane **Photos**-e chobi dile card-er niche chobi dekhabe, ar **Buttons**-e "View poster" button dile boro kore khole.

Notun entry list-er niche jora hoy. Order bodlate entry-ta drag kore ghorao.

## Text-e bold ar Kaggle number

- `**ei rokom**` likhle bold hoy.
- About paragraph-e `{kaggle.rank}`, `{kaggle.total}`, `{kaggle.notebooks}`, `{kaggle.datasets}`, `{kaggle.competitions}` likhle **Kaggle numbers** section-er number boshe jay. Kaggle-er number bodlale shudhu oi ek jaygay bodlaw.

## Menu ar notun page

Upore menu-te 3 ta dropdown ache: **AI** (ML, Deep Learning, Computer Vision, LLMs & Agents), **Projects** (Projects, Hackathons & Fests, Leadership) ar **Learning** (Kaggle, Certificates, Education). Achievements ar Contact alada.

- Kono entry **Hackathons & Fests** ba **Volunteering** page-e dekhate chaile Leadership ba Achievements-er oi entry-te **Show on a separate page** theke `hackathon` ba `volunteer` dao, ar **Order** e shal-mash dao (jemon `2026-12`, notun age).
- Menu-r lekha bodlate ba notun item dite `index.html`-er `<nav>` block-e `<li class="dd">` er bhitore dekho. Dropdown-er code `src/nav.ts` (TypeScript), compile hoye `nav.js` hoy.

## Site-er rong (Cream, Mint, Blush, Old)

Site-er niche dan kone ekta chhoto pill ache: **Cream**, **Mint**, **Blush**, **Old**. Je kono ekta-te click korlei rong bodle jay, ar browser-e mone thake.

- Pratham bar jara site-e ashe tara **Cream** dekhe. Eta bodlate `index.html`-er `:root{...}` block-er rong bodlao.
- Mint, Blush ar Old-er rong `:root[data-t="lb"]`, `:root[data-t="lc"]`, `:root[data-t="old"]` block-e ache.
- Pill-er code `src/theme.ts` (TypeScript), compile hoye `theme.js` hoy.

## Skills ar Projects

- Skill-er **Groups**: `core` dile Core Skills-e ashe; `lang`, `dl`, `cv`, `ml`, `agent`, `data`, `ops`, `robo`, `lead`, `remote` filter-er jonno.
- Project-er **Groups**: `featured`, `cv`, `dl`, `ml`, `ai`, `sw`.

## Pages CMS chhara edit

GitHub-e `data/` folder-e jao, file kholo, pencil icon chap, edit koro, **Commit changes**. Save-er age `node tools/check-data.js` chalale (computer-e Node.js thakle) bhul dhora porbe: file-er JSON thik ache kina ar shob chobi ache kina.

## Ja ekhono form-e nei

Hero-r "Open to AI/ML..." line, section-er heading, menu-r nam, ar CV-er PDF file. CV bodlate GitHub-e `Md_Feroz_Ahmed_CV.pdf` same nam-e upload koro.

## Kono jinish bhenge gele

Site-e "Some content could not be loaded" dekhale kono JSON file-e bhul ache (jemon ekta comma bad porse). Pages CMS-e abar save koro, ba GitHub-er History theke ager version-e fire jao.
