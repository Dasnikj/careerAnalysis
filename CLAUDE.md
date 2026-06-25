# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server (Vite HMR)
npm run build      # Type-check + production build (tsc -b && vite build)
npm run lint       # Run oxlint
npm run preview    # Preview the production build locally
```

There are no tests in this project.

## Architecture

Single-page React 19 app built with Vite. No routing — the entire app is a three-step wizard controlled by `AppStep` state in `App.tsx`.

**Flow:** `CandidateForm` → `Questionnaire` → `ResultSummary`

All wizard state (step, candidate details, answers, self-ratings, computed scores) lives in `App.tsx` and is persisted to `localStorage` under the `qa_*` keys so progress survives page refresh.

**Data loading:** CSV files in `src/data/` are imported at build time using Vite's `?raw` import. `csvParser.ts` parses them at runtime into typed `Question[]` and `Skill[]` arrays. There is no network layer or backend.

**Scoring:** Each question's answer maps directly to a career path option (A–E). `calculateScores` simply tallies the count per option. The winning option determines the primary career path; if the gap to the second-place option is ≤3, a secondary path is also shown. All five career paths with their 90-day action plans are hardcoded in `src/utils/scoring.ts` under `CAREER_PATHS`.

**Exports:** `src/utils/exportCsv.ts` builds CSV blobs client-side and triggers browser downloads. Two exports are available from the result screen: per-question answers and a result summary row. A plain-text clipboard copy is also available.

## Key files

| File | Purpose |
|------|---------|
| `src/types.ts` | All shared TypeScript interfaces (`Question`, `Skill`, `CandidateDetails`, `Scores`, `CareerPath`) |
| `src/utils/scoring.ts` | `CAREER_PATHS` constant + score calculation + primary/secondary path logic |
| `src/utils/csvParser.ts` | CSV parsing (handles quoted fields) |
| `src/utils/exportCsv.ts` | Client-side CSV generation and clipboard copy |
| `src/data/questionnaire.csv` | 50 questions with columns: `question_id, section, question, option_a–e` |
| `src/data/self_rating_skills.csv` | Optional skill self-rating list with columns: `skill_id, skill_name` |

## Linting

Oxlint is configured in `.oxlintrc.json` with the `react`, `typescript`, and `oxc` plugins. `react/rules-of-hooks` is an error; `react/only-export-components` is a warning.

## Extending content

- To add/edit questions: modify `src/data/questionnaire.csv`. Each option letter (A–E) maps to a career path key.
- To add/edit career path definitions (title, explanation, focus areas, 90-day plan): edit `CAREER_PATHS` in `src/utils/scoring.ts`.
- To add/edit self-rating skills: modify `src/data/self_rating_skills.csv`.
