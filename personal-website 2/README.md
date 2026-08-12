# Patricia's World

Patricia Apilado's personal website — a UX content strategy portfolio and a
personal site, in one place. Built with React + Vite, deployed for free on
GitHub Pages.

This README is written for someone with **very little coding experience**.
If you can edit a Word document, you can maintain this site.

---

## The one idea that matters

Almost everything you'll ever want to change lives in plain text files
inside `src/data/`. You never need to touch the design or layout code to
update your bio, add a job, add a project, add a photo, or write a blog
post. Find the right data file, edit the text between quotes, save, and
push. Done.

| To change...              | Edit this file                  |
|----------------------------|----------------------------------|
| Your name, title, bio, contact links | `src/data/profile.js` |
| Nav links, site title, social links  | `src/data/site.js` |
| The "Currently reading/making/etc." box | `src/data/currently.js` |
| Portfolio / case study projects | `src/data/work.js` |
| Resume: jobs, education, skills, tools | `src/data/resume.js` |
| For Fun / Beyond Work categories | `src/data/interests.js` |
| Notes / journal posts | `src/data/notes.js` |
| Photos | drop files into `public/images/...` and reference the path in the matching data file |
| Resume PDF | replace `public/resume/Patricia-Apilado-Resume.pdf`, same filename |

---

## 1. Installing the project (one-time setup)

You need two free programs on your computer:

1. **Node.js** — download the "LTS" version from [nodejs.org](https://nodejs.org) and install it like any app.
2. **Git** — download from [git-scm.com](https://git-scm.com) and install it.
3. A code editor — [VS Code](https://code.visualstudio.com) (free) is a good, simple choice.

Once those are installed, open a terminal (Terminal on Mac, Command Prompt or
PowerShell on Windows), navigate into this project folder, and run:

```
npm install
```

This downloads all the pieces the site needs to run. You only need to do
this once (and again any time you pull the project onto a new computer).

## 2. Running the site on your own computer

```
npm run dev
```

This starts a local preview. It will print a URL like
`http://localhost:5173` — open that in your browser. The page updates
automatically as you save changes to any file. Press `Ctrl + C` in the
terminal to stop it.

## 3. How to change your bio, title, and contact info

Open `src/data/profile.js`. Everything is a labeled value in quotes, for
example:

```js
title: 'UX Content Strategist',
email: 'pmapilado@gmail.com',
```

Change the text between the quotes, save the file, and refresh your browser
(if `npm run dev` is running) to see it update. `bioParagraphs` and
`outsideWorkParagraphs` are arrays — each line between `"..."` is one
paragraph. Add or remove a paragraph by adding or removing a line.

## 4. How to update your resume

There are two separate things:

- **The downloadable PDF button** — replace the file at
  `public/resume/Patricia-Apilado-Resume.pdf` with your new PDF, keeping the
  exact same filename. The "Download Resume (PDF)" button will automatically
  point to the new file.
- **The web page version** — open `src/data/resume.js` and edit:
  - `experience` — an array of jobs. Copy an existing `{ ... }` block to add
    a new job, or delete one to remove it.
  - `education` — same pattern, one block per degree.
  - `skillCategories` — an object where each category name lists its
    skills. Add a skill by adding a line inside the array; add a whole new
    category by adding a new `CategoryName: [ ... ]` line.
  - `tools` — one flat list of tool names.

## 5. How to add a new portfolio project

Open `src/data/work.js`. Copy one of the existing project objects (start
from `{` and end at the matching `}`), paste it as a new item in the array,
and change the values: `title`, `client`, `year`, `role`, `category` (used
for the filter buttons on the Work page), `summary`, `challenge`,
`approach`, `process`, `deliverables`, `results`, `skills`, `images`, and
`links`. The `slug` value becomes the project's URL
(`/work/your-slug-here`) — keep it lowercase with hyphens, no spaces.

## 6. How to add a photo

1. Put the image file in the matching folder under `public/images/`:
   - `profile/` — headshot / portrait photos
   - `work/` — project/case-study images
   - `fun/` — For Fun / Beyond Work photos
   - `blog/` — Notes cover images
2. In the matching data file, reference it as `/images/<folder>/<filename>`,
   for example `/images/fun/coffee-01.jpg`.
3. Always add a short, descriptive `alt` text alongside it — this is read
   aloud by screen readers and used by search engines, so describe what's
   actually in the photo (e.g. "Sourdough loaf cooling on a wire rack", not
   "IMG_4021").

Each `public/images/*` folder has a `README.txt` with more detail on
recommended file types and sizes. Photos of very different sizes are fine —
the photo grid crops them gracefully.

## 7. How to add a blog / Notes post

Open `src/data/notes.js` and copy an existing post object as a template.
Fill in `slug` (becomes the URL `/notes/your-slug`), `title`, `date`,
`category`, `coverImage`, `excerpt` (used on the Notes list page), `content`
(an array of strings — each one is a paragraph), and `tags`.

## 8. How to change your interests / For Fun categories

Open `src/data/interests.js` — it's an array of category objects. Add a new
category by copying an existing block and changing `label`, `description`,
and `images`. Delete a block to remove a category entirely — nothing else
in the code needs to change; the For Fun page and the "Beyond Work" section
on the homepage both read this list directly.

## 9. How to publish the site on GitHub Pages

1. Create a **free GitHub account** at [github.com](https://github.com) if
   you don't have one already (username: `pmapilado`).
2. Create a **new repository** named exactly `pmapilado.github.io`
   (this exact name is what makes GitHub host it at the root of
   `https://pmapilado.github.io`). Leave it empty — don't add a README from
   GitHub's side.
3. In this project folder, run:
   ```
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/pmapilado/pmapilado.github.io.git
   git push -u origin main
   ```
   (GitHub will prompt you to sign in the first time you push.)
4. On GitHub, go to your repo → **Settings → Pages** → under "Build and
   deployment," set **Source** to **GitHub Actions**.
5. That's it. Every time you push to `main`, the site automatically rebuilds
   and republishes itself — you don't need to run any build commands
   yourself. Check the **Actions** tab in your repo to watch it deploy (it
   takes about a minute). Your live site will be at
   `https://pmapilado.github.io`.

## 10. How to update the site after it's live

The workflow is the same every time:

1. Make your edits (bio, a new project, a new photo, whatever).
2. Preview locally with `npm run dev` if you want to double-check it.
3. Save, then in the terminal:
   ```
   git add .
   git commit -m "Describe what you changed"
   git push
   ```
4. Wait about a minute — GitHub Actions rebuilds and republishes
   automatically. No manual build step, no FTP, nothing else to configure.

---

## A few things worth knowing

- **Contact form:** the form on the Contact page currently points to a
  placeholder [Formspree](https://formspree.io) endpoint. Formspree is a
  free service that lets a static site (no backend server) receive form
  submissions by email. Sign up for a free account, create a form, and
  paste your real form endpoint into `FORMSPREE_ENDPOINT` near the top of
  `src/pages/Contact.jsx`. Until you do, the form falls back to opening a
  plain `mailto:` link, so nothing is ever broken for a visitor.
- **LinkedIn URL:** I set this to `https://www.linkedin.com/in/pmapilado` as
  a placeholder in `src/data/profile.js` and `src/data/site.js` — double
  check it's correct and update both files if not.
- **Photos:** every photo on the site right now is a placeholder SVG
  (a plain colored box with a label). Swap them for your real photos
  whenever you're ready, following the instructions in section 6 above and
  in each folder's `README.txt`.
- **Sample projects:** the three case studies in `src/data/work.js` are
  placeholder examples showing the shape of a real case study (challenge,
  approach, process, deliverables, results). Replace the content with your
  real project details, or add more using the same pattern.
- **Accessibility & performance:** the site uses semantic HTML, visible
  keyboard focus states, alt text everywhere, and respects
  "reduce motion" operating-system settings. Try not to remove these when
  editing — they're what make the site usable for everyone.

## Project structure, for reference

```
public/
  images/            ← photos, organized by section
  resume/            ← your downloadable resume PDF
  robots.txt, sitemap.xml   ← SEO files, list your pages for search engines
src/
  data/              ← ALL editable content lives here
  components/        ← reusable building blocks (cards, layout, UI) — rarely need editing
  pages/             ← one file per page — rarely need editing
  styles/            ← colors, type, spacing (design tokens) — edit cautiously
.github/workflows/deploy.yml   ← the automation that publishes the site
```

## What you could add later

The structure leaves room to grow without a redesign: a photography page, a
recipes section, a travel log, a reading list, favorite products, a
newsletter signup, testimonials, or a speaking-engagements page. Each of
these would follow the same pattern as an existing page — a new data file,
a new page component, a new nav link in `src/data/site.js`.
