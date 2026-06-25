import type { AnswerOption, CandidateDetails, Question, Scores, Skill } from '../types';
import {
  CAREER_PATHS, getPrimaryPath, getSecondaryPath, isBlendedPath,
} from '../utils/scoring';
import { exportAnswersCSV, exportResultCSV, buildResultSummaryText } from '../utils/exportCsv';

interface Props {
  candidate: CandidateDetails;
  questions: Question[];
  answers: Record<string, AnswerOption>;
  scores: Scores;
  skills: Skill[];
  selfRatings: Record<string, number>;
  onReset: () => void;
  onBack: () => void;
}

const RATING_LABELS: Record<number, string> = {
  1: 'Beginner', 2: 'Basic', 3: 'Comfortable', 4: 'Strong', 5: 'Expert',
};

const OPTION_LABELS: Record<AnswerOption, string> = {
  A: 'QA Manager / Test Manager',
  B: 'Business Analyst / UAT Lead',
  C: 'Compliance / Quality Governance Lead',
  D: 'Scrum Master / Delivery Coordinator',
  E: 'Senior Manual QA Lead + Modern QA Upgrade',
};

const WHAT_NOT_TO_FORCE = [
  'Java or Python coding',
  'Selenium automation development',
  'Full automation engineer path',
  'LeetCode or developer-style learning',
  'Any pressure to become a coder',
];

const WHAT_TO_ENCOURAGE = [
  'AI-assisted QA (ChatGPT, Copilot for QA work)',
  'Requirement analysis and UAT ownership',
  'QA leadership and test strategy',
  'RTM, compliance, and government-project governance',
  'Resume repositioning and LinkedIn update',
  'Stakeholder communication and mentoring',
  'Test strategy and QA metrics ownership',
];

export default function ResultSummary({
  candidate, questions, answers, scores, skills, selfRatings, onReset, onBack,
}: Props) {
  const primary = getPrimaryPath(scores);
  const secondary = getSecondaryPath(scores, primary);
  const blended = isBlendedPath(scores);
  const path = CAREER_PATHS[primary];
  const totalAnswered = Object.keys(answers).length;

  const handleCopyResult = async () => {
    const text = buildResultSummaryText(candidate, scores, totalAnswered, questions.length);
    try {
      await navigator.clipboard.writeText(text);
      alert('Result summary copied to clipboard!');
    } catch {
      alert('Could not copy. Please select and copy manually.');
    }
  };

  return (
    <div className="result-page">
      <div className="result-header">
        <h1>Your Career Growth Assessment Result</h1>
        {blended && (
          <div className="blended-notice">
            Your profile shows a blended path. Two directions are equally strong for you.
          </div>
        )}
      </div>

      {/* Candidate Details */}
      <div className="card result-section">
        <h2>Candidate Details</h2>
        <div className="detail-grid">
          <div><span className="detail-label">Name</span><span>{candidate.name}</span></div>
          <div><span className="detail-label">Role</span><span>{candidate.currentRole || '—'}</span></div>
          <div><span className="detail-label">Experience</span><span>{candidate.yearsExperience ? `${candidate.yearsExperience} years` : '—'}</span></div>
          <div><span className="detail-label">Domain</span><span>{candidate.domain || '—'}</span></div>
          <div><span className="detail-label">Mentor</span><span>{candidate.mentorName || '—'}</span></div>
          <div><span className="detail-label">Date</span><span>{candidate.date || '—'}</span></div>
          <div><span className="detail-label">Questions Answered</span><span>{totalAnswered} / {questions.length}</span></div>
        </div>
      </div>

      {/* Score Table */}
      <div className="card result-section">
        <h2>Score Breakdown</h2>
        <table className="score-table">
          <thead>
            <tr>
              <th>Option</th>
              <th>Career Direction</th>
              <th>Score</th>
              <th>Bar</th>
            </tr>
          </thead>
          <tbody>
            {(['A', 'B', 'C', 'D', 'E'] as AnswerOption[]).map(opt => (
              <tr key={opt} className={opt === primary ? 'primary-row' : opt === secondary ? 'secondary-row' : ''}>
                <td><span className="option-badge">{opt}</span></td>
                <td>{OPTION_LABELS[opt]}</td>
                <td className="score-num">{scores[opt]}</td>
                <td>
                  <div className="score-bar-bg">
                    <div
                      className="score-bar-fill"
                      style={{ width: `${Math.round((scores[opt] / questions.length) * 100)}%` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Primary Path */}
      <div className="card result-section primary-path-card">
        <div className="path-badge-row">
          <span className="path-badge primary">Primary Path</span>
          <h2>{path.title}</h2>
        </div>
        <p className="path-explanation">{path.explanation}</p>

        <h3>Focus Areas</h3>
        <ul className="focus-list">
          {path.focusAreas.map(f => <li key={f}>{f}</li>)}
        </ul>

        <h3>Suggested Positioning</h3>
        <blockquote className="positioning-quote">"{path.positioning}"</blockquote>

        <h3>Your 90-Day Plan</h3>
        <div className="ninety-day">
          <div className="day-block">
            <h4>Days 1–30</h4>
            <ul>{path.ninetyDayPlan.days1_30.map(a => <li key={a}>{a}</li>)}</ul>
          </div>
          <div className="day-block">
            <h4>Days 31–60</h4>
            <ul>{path.ninetyDayPlan.days31_60.map(a => <li key={a}>{a}</li>)}</ul>
          </div>
          <div className="day-block">
            <h4>Days 61–90</h4>
            <ul>{path.ninetyDayPlan.days61_90.map(a => <li key={a}>{a}</li>)}</ul>
          </div>
        </div>
      </div>

      {/* Secondary Path */}
      {secondary && (
        <div className="card result-section secondary-path-card">
          <div className="path-badge-row">
            <span className="path-badge secondary">Secondary Path</span>
            <h2>{CAREER_PATHS[secondary].title}</h2>
          </div>
          <p className="path-explanation">{CAREER_PATHS[secondary].explanation}</p>
          <h3>Focus Areas</h3>
          <ul className="focus-list">
            {CAREER_PATHS[secondary].focusAreas.map(f => <li key={f}>{f}</li>)}
          </ul>
        </div>
      )}

      {/* Self-Rating Summary */}
      {skills.some(s => selfRatings[s.skill_id]) && (
        <div className="card result-section">
          <h2>Self-Rating Summary</h2>
          <div className="rating-summary-grid">
            {skills.map(s => {
              const r = selfRatings[s.skill_id];
              if (!r) return null;
              return (
                <div key={s.skill_id} className="rating-summary-row">
                  <span className="skill-name">{s.skill_name}</span>
                  <div className="rating-dots-display">
                    {[1,2,3,4,5].map(n => (
                      <span key={n} className={`dot-display ${r >= n ? 'active' : ''}`} />
                    ))}
                  </div>
                  <span className="rating-label-text">{RATING_LABELS[r]}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* What not to force / What to encourage */}
      <div className="card result-section mentor-notes">
        <h2>Mentor Guidance</h2>
        <div className="mentor-columns">
          <div className="mentor-col">
            <h3 className="not-force">What NOT to Force</h3>
            <ul>
              {WHAT_NOT_TO_FORCE.map(i => <li key={i}>{i}</li>)}
            </ul>
          </div>
          <div className="mentor-col">
            <h3 className="encourage">What to Encourage</h3>
            <ul>
              {WHAT_TO_ENCOURAGE.map(i => <li key={i}>{i}</li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* Export Buttons */}
      <div className="card result-section export-section">
        <h2>Export & Save</h2>
        <div className="export-buttons">
          <button
            className="btn-export"
            onClick={() => exportAnswersCSV(candidate, questions, answers)}
          >
            Export Answers CSV
          </button>
          <button
            className="btn-export"
            onClick={() => exportResultCSV(candidate, scores)}
          >
            Export Result CSV
          </button>
          <button className="btn-export" onClick={handleCopyResult}>
            Copy Result Summary
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="result-actions">
        <button className="btn-secondary" onClick={onBack}>
          ← Back to Questions
        </button>
        <button className="btn-danger" onClick={onReset}>
          Reset All Data
        </button>
      </div>
    </div>
  );
}
