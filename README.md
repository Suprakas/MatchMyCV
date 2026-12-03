# MatchMyCV

**How well does your resume match the job?** Paste your resume and a job description to see a match score, the skills you have, the ones you're missing, and the job description highlighted skill by skill. Everything runs in your browser; nothing is uploaded.

**Live demo:** https://matchmycv-jd.netlify.app

![MatchMyCV](docs/screenshot.png)

## Why I built it

I'm applying for frontend roles and wanted a quick way to check each job description against my resume before applying. It's the tool I use for my own job search.

## Features

- **Match score:** the % of the job's skills that appear in your resume, with a verdict
- **Missing / matched / extra skills** as chips, with a "Copy list" button for the missing ones
- **Highlighted job description:** green = you have it, red = missing
- **Understands different spellings:** "JS" = JavaScript, "ReactJS" = React, "WCAG" = Accessibility, about 70 skills in all
- **Whole-word matching:** "Java" isn't found inside "JavaScript", and "the rest of the team" isn't read as REST
- Your text is saved in the browser, so it's still there next time
- Private: no server and no upload

## Tech stack

React 19 · Tailwind CSS v4 · Vite · Vitest

## Getting started

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # 7 tests
npm run build
```

## How the matching works

1. `src/data/skills.js` lists each skill with its other spellings.
2. `src/lib/skills.js` builds one regular expression from all of them (longest first, so "React Router" wins over "React") with whole-word boundaries, and finds every mention.
3. `src/lib/compare.js` compares the two lists: matched, missing, extra and the score, then splits the job text into highlighted pieces.

## Project structure

```
src/
  data/        skills.js (the dictionary), samples.js
  lib/         skills.js (finding mentions), compare.js (score + highlighting)
  hooks/       useStoredState (useState + localStorage)
  components/  TextPanel, ScoreCard, SkillGroup, HighlightedText
tests/         skills.test.js, compare.test.js
```

## Deploy

Any static host. Netlify: build `npm run build`, publish `dist`. Vercel: import the repo, preset **Vite**.

---

Built by **Suprakash Ballav**.
