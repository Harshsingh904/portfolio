# Harsh Raj — Portfolio

A personal portfolio built with **React + Vite + Tailwind CSS + Framer Motion**.

## 1. Where everything goes

Unzip this folder anywhere on your machine. The structure is already laid out correctly:

```
portfolio-react/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── public/
│   └── resume.pdf        ← add your real resume here (see step 3)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data.js            ← all site content: projects, skills, links, etc.
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Experience.jsx
        ├── Education.jsx
        ├── Achievements.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── Reveal.jsx     ← shared scroll-reveal animation wrapper
```

## 2. Run it

From inside the `portfolio-react` folder:

```bash
npm install
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`) — open it in your browser.

To build a production version:

```bash
npm run build
npm run preview
```

## 3. Things you need to fill in before publishing

Everything below is marked with a `// TODO` comment in `src/data.js` as well:

- **Resume**: drop your actual resume PDF at `public/resume.pdf`. The "Download Resume" button already points to `/resume.pdf` — it will just 404 until the file exists.
- **LeetCode profile URL**: `profileLinks.leetcode` in `src/data.js` is a placeholder — replace with your real profile link.
- **Project GitHub links**: each project in `src/data.js` currently points its GitHub button at your profile (`github.com/Harshsingh904`) rather than the specific repo, since the individual repo URLs weren't provided. Replace each `github` field with the actual repository URL.
- **Live Demo links**: each project's `demo` field is `'#'` — replace with a real deployed URL once you host the app, or remove the button from `Projects.jsx` if you don't have one yet.
- **Contact form**: the form in `Contact.jsx` is frontend-only (it just shows a confirmation message). Wire it up to something like Formspree, EmailJS, or your own backend endpoint to actually receive submissions.

## 4. Editing content

Almost all text on the site — skills, project descriptions, metrics, certifications, achievements — lives in `src/data.js` as plain arrays and objects. Edit that file for content changes; you shouldn't need to touch the component files for routine updates.

## 5. Design notes

- Dark theme with a single teal accent (`#5EEAD4`) and a secondary violet used sparingly in the hero's node-graph motif.
- Headings use **Sora**, body text uses **Inter**, and metrics/tech badges use **JetBrains Mono** to visually separate "data" from prose.
- Motion is deliberately restrained: one entrance sequence in the hero, a single reveal-on-scroll per section, and a hover-lift + detail-reveal on project cards — not animation on every element.
- Respects `prefers-reduced-motion`.
