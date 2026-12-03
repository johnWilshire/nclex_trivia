# NCLEX Prep — Nursing Trivia Game

A static NCLEX-style nursing trivia game. No server and no dependencies. Open `index.html` in a browser, or host it on any static host. Question sources are split into topic files and compiled into `dist/questions.js`, which is committed, so the app still runs without a build step.

**Educational use only.** Not medical advice, not affiliated with NCSBN (NCLEX is an NCSBN trademark). See the disclaimer at the bottom of the app.

## Play locally

Open `index.html` in a desktop browser. Everything works from `file://` except the installable offline mode, which needs a real web address.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, then select the `main` branch and `/ (root)`.
3. Wait a minute or two. The game is served at `https://<username>.github.io/<repo>/`.

All asset paths are relative, so the site works from a repository subpath as well as from a custom domain.

The `docs/` folder and PDFs are excluded by `.gitignore` because the NCSBN test plan is copyrighted and should not be redistributed.

## Updating a deployed copy

After changing any app file, bump `CACHE_NAME` in `sw.js` (for example `nclex-prep-v3` → `v4`). The service worker keeps a cached copy for offline play, and without a new name returning visitors may keep seeing the old version.

## Scripts

```bash
npm run build          # validate questions/ and regenerate dist/questions.js
npm run build:preview  # include pending questions -> dist/questions.preview.js
npm test               # check the build is current, then run content and logic tests
npm run zip            # build ../nclex_trivia_game.zip for sharing, excluding docs/
```

## Adding or editing questions

1. Edit the matching file in `questions/` (one file per topic), or add a new topic file that defines `const TOPIC_QUESTIONS = [...]`.
2. Set `status` to `approved`, `pending`, or `rejected`. Only approved items ship in `dist/questions.js`; pending items appear in the preview build; rejected items are dropped.
3. Mark items used by Priority mode with `priority: true` and calculation items with `calc: true`. The build derives `PRIORITY_IDS` and `CALC_IDS` automatically.
4. Run `npm run build`, then `npm test`.

Item `id`s are stable identifiers used by saved progress and browser overrides. Never renumber existing ids.

## Question sampling

Standard, What-If, Mixed, Priority, and Calculation modes deal from a shuffled deck rather than re-shuffling the whole pool every round. Consecutive rounds continue where the previous round stopped, so a question normally does not return until the deck has been exhausted. The deck is kept per mode/category and resets when the bank or the weak-spot setting changes.

Two cases still repeat by design: choosing **All** questions in a round deals the whole pool, and a category with fewer questions than the round length cannot fill a round without reusing cards.

## Project layout

| File | Purpose |
|---|---|
| `index.html` | All screens: home, quiz, results, progress, settings, admin |
| `styles.css`, `admin.css` | Game styles; admin panel and mobile styles |
| `questions/` | Question source, one file per topic; `status` controls what ships |
| `meta.js` | NCLEX test-plan targets and id-to-area mapping (build source) |
| `scripts/build-bank.js` | Validates source and generates `dist/questions.js` |
| `dist/questions.js` | Generated bank loaded by the app; do not edit by hand |
| `hypotheticals.js` | What-If questions (same topics, changed client condition) |
| `cases.js` | Case-study questions grouped by client scenario |
| `progress.js` | Spaced repetition, daily challenge, streaks, leaderboards, import/export |
| `dashboard.js` | Progress dashboard and export file |
| `game.js` | Game flow, scoring, badges, routing |
| `admin.js` | Question bank admin panel |
| `manifest.json`, `sw.js`, `icon.svg` | Installable app and offline cache |
| `questions.md` | Coverage targets, answer review, and known issues |
| `tests/` | Test suite |

Case studies are grouped by `caseId`; each group presents linked questions against the same client scenario. Add three or more validated items under a unique `caseId` when creating a new study.

## Content status

The question bank has not been reviewed by a clinician yet. `questions.md` records the review process, the review metadata format, and the items that need checking. Treat the content as study material, not clinical guidance.

## License

MIT — see [LICENSE](LICENSE). © 2026 John Wilshire.

NCLEX® is a registered trademark of the National Council of State Boards of Nursing, Inc. This project is not affiliated with or endorsed by NCSBN.
