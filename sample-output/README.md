# QA Career Growth Assessment — Developer Reference

This document covers how to run the app locally, where to edit questions, and how the CSV import, answer export, and scoring system work.

---

## Running the App Locally

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The app runs at `http://localhost:5173` with no backend required. All data is stored in the browser's `localStorage`.

To build for production:

```bash
npm run build
# output goes to dist/
```

---

## Where to Edit Questions

Questions live in a single CSV file:

```
src/data/questionnaire.csv
```

**Column structure:**

| Column | Description |
|--------|-------------|
| `question_id` | Unique ID — must match pattern `Q1`, `Q2`, … `Q50` |
| `section` | Section heading shown in the sidebar and on the question card |
| `question` | The question text shown to the candidate |
| `option_a` | Text for option A |
| `option_b` | Text for option B |
| `option_c` | Text for option C |
| `option_d` | Text for option D |
| `option_e` | Text for option E |

**Rules:**
- Every row must have all five options filled in — no empty option columns.
- Do not change the header row.
- To add a question, append a new row with a unique `question_id`. The scoring logic will pick it up automatically.
- To remove a question, delete its row. The progress bar and count update to match.
- If a question text or option text contains a comma, wrap the value in double quotes.

**Self-rating skills** live in a separate CSV:

```
src/data/self_rating_skills.csv
```

Each row is `skill_id,skill_name`. Add or remove rows to change which skills appear in the Self-Rating section. Ratings are optional and do not affect the scored result.

---

## How CSV Import Works

At startup, `src/utils/csvParser.ts` fetches both CSV files as static assets via `fetch()`. Vite serves them from `src/data/` during development and includes them in the production build.

The parser (`parseCSV`) splits each line on commas while respecting quoted fields, then maps each row to a typed `Question` or `Skill` object. The parsed questions are passed as props down to `Questionnaire` → `QuestionCard`.

Key flow:

```
App.tsx (useEffect on mount)
  → fetch('/src/data/questionnaire.csv')  [dev] or bundled asset [prod]
  → parseCSV(text)
  → setQuestions(parsed)
  → questions rendered in QuestionCard
```

No build step is needed when editing the CSV — save the file and the Vite dev server hot-reloads automatically.

---

## How Answer Export Works

When the candidate clicks **Export Answers CSV** on the result page, `src/utils/exportCsv.ts` runs `exportAnswersCSV()`.

It produces one row per question with these columns:

```
candidate_name, current_role, years_experience, domain,
mentor_name, date, question_id, section, question,
selected_option, selected_answer
```

- `selected_option` is the letter chosen (A / B / C / D / E), or empty if skipped.
- `selected_answer` is the full text of the chosen option.
- The file is generated in-browser as a `Blob` and downloaded directly — no server call.

See `sample_answers_export.csv` in this folder for a complete 50-question example.

A second button, **Export Result CSV**, downloads a single-row summary:

```
candidate_name, primary_path, secondary_path,
score_a, score_b, score_c, score_d, score_e
```

See `sample_result_export.csv` for an example.

A third button, **Copy Result Summary**, copies a plain-text block to the clipboard covering candidate details, score breakdown, primary path, focus areas, and the 90-day plan.

---

## How Scoring Works

Each of the 50 questions has five options labelled A through E. The letter chosen maps directly to a career path:

| Option | Career Path |
|--------|-------------|
| A | QA Manager / Test Manager |
| B | Business Analyst / UAT Lead |
| C | Compliance / Quality Governance Lead |
| D | Scrum Master / Delivery Coordinator |
| E | Senior Manual QA Lead + AI-Enabled Modern QA Upgrade |

After all questions are answered, `calculateScores()` in `src/utils/scoring.ts` counts how many times each letter was selected:

```ts
// simplified
const scores = { A: 0, B: 0, C: 0, D: 0, E: 0 };
for (const answer of Object.values(answers)) scores[answer]++;
```

**Primary path** — the letter with the highest count.

**Secondary path** — the letter with the second-highest count, shown only if it is within 3 points of the primary. If the gap is larger than 3 the secondary path is not shown.

**Blended path** — if two letters are tied at the top, the result page says *"Your profile shows a blended path"* and displays both paths equally.

### Score example (from `sample_result_export.csv`)

```
A = 44  →  Primary: QA Manager / Test Manager
B =  2  →  Secondary: Business Analyst / UAT Lead (gap = 42, too large — not shown)
C =  1
D =  1
E =  2
```

A secondary path would appear only if the second score were 41 or higher (within 3 of 44).

### Scoring is not weighted

Every question counts equally. There is no section weighting and no negative scoring. The only adjustment is the ±3 threshold for showing a secondary path.

---

## File Structure Reference

```
src/
  data/
    questionnaire.csv         ← edit questions here
    self_rating_skills.csv    ← edit self-rating skills here
  utils/
    csvParser.ts              ← parses both CSV files
    scoring.ts                ← score calculation and career path definitions
    exportCsv.ts              ← answer export, result export, clipboard copy
  components/
    CandidateForm.tsx         ← name / role / experience fields
    Questionnaire.tsx         ← question navigation and section sidebar
    QuestionCard.tsx          ← individual question with A–E options
    ProgressBar.tsx           ← answered / remaining / percentage
    SelfRating.tsx            ← 18-skill self-rating (1–5 dots)
    ResultSummary.tsx         ← result page with paths, 90-day plan, exports
  App.tsx                     ← root state, localStorage load/save, routing

sample-output/
  sample_answers_export.csv  ← example of the 50-row answers export
  sample_result_export.csv   ← example of the 1-row result export
  README.md                  ← this file
```
