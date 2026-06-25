import { useState, useEffect } from 'react';
import type { AnswerOption, CandidateDetails, Question, Scores, Skill } from './types';
import { parseQuestions, parseSkills } from './utils/csvParser';
import { calculateScores } from './utils/scoring';
import CandidateForm from './components/CandidateForm';
import Questionnaire from './components/Questionnaire';
import ResultSummary from './components/ResultSummary';
import questionnaireCSV from './data/questionnaire.csv?raw';
import skillsCSV from './data/self_rating_skills.csv?raw';
import './styles.css';

type AppStep = 'form' | 'questionnaire' | 'result';

const LS_KEYS = {
  step: 'qa_step',
  candidate: 'qa_candidate',
  answers: 'qa_answers',
  ratings: 'qa_ratings',
  scores: 'qa_scores',
};

const DEFAULT_CANDIDATE: CandidateDetails = {
  name: '', currentRole: '', yearsExperience: '',
  domain: '', mentorName: '', date: new Date().toISOString().slice(0, 10),
};

function loadLS<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch { return fallback; }
}

function saveLS(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

export default function App() {
  const [questions] = useState<Question[]>(() => parseQuestions(questionnaireCSV));
  const [skills] = useState<Skill[]>(() => parseSkills(skillsCSV));

  const [step, setStep] = useState<AppStep>(() => loadLS(LS_KEYS.step, 'form'));
  const [candidate, setCandidate] = useState<CandidateDetails>(() =>
    loadLS(LS_KEYS.candidate, DEFAULT_CANDIDATE)
  );
  const [answers, setAnswers] = useState<Record<string, AnswerOption>>(() =>
    loadLS(LS_KEYS.answers, {})
  );
  const [selfRatings, setSelfRatings] = useState<Record<string, number>>(() =>
    loadLS(LS_KEYS.ratings, {})
  );
  const [scores, setScores] = useState<Scores>(() =>
    loadLS(LS_KEYS.scores, { A: 0, B: 0, C: 0, D: 0, E: 0 })
  );

  useEffect(() => { saveLS(LS_KEYS.step, step); }, [step]);
  useEffect(() => { saveLS(LS_KEYS.candidate, candidate); }, [candidate]);
  useEffect(() => { saveLS(LS_KEYS.answers, answers); }, [answers]);
  useEffect(() => { saveLS(LS_KEYS.ratings, selfRatings); }, [selfRatings]);
  useEffect(() => { saveLS(LS_KEYS.scores, scores); }, [scores]);

  const handleAnswer = (qId: string, opt: AnswerOption) =>
    setAnswers(prev => ({ ...prev, [qId]: opt }));

  const handleRating = (skillId: string, rating: number) =>
    setSelfRatings(prev => ({ ...prev, [skillId]: rating }));

  const handleCalculate = () => {
    const s = calculateScores(answers);
    setScores(s);
    setStep('result');
  };

  const handleReset = () => {
    if (!window.confirm('Are you sure you want to reset all data? This cannot be undone.')) return;
    Object.values(LS_KEYS).forEach(k => localStorage.removeItem(k));
    setCandidate(DEFAULT_CANDIDATE);
    setAnswers({});
    setSelfRatings({});
    setScores({ A: 0, B: 0, C: 0, D: 0, E: 0 });
    setStep('form');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-inner">
          <h1>QA Career Growth Assessment</h1>
          <p className="header-sub">For Senior QA Professionals · 50 Questions · Career Discovery</p>
        </div>
        {step !== 'form' && (
          <div className="header-meta">
            <span className="header-name">{candidate.name}</span>
            {step === 'questionnaire' && (
              <span className="answered-chip">
                {Object.keys(answers).length} / {questions.length} answered
              </span>
            )}
          </div>
        )}
      </header>

      <main className="app-main">
        {step === 'form' && (
          <CandidateForm
            details={candidate}
            onChange={setCandidate}
            onStart={() => setStep('questionnaire')}
          />
        )}

        {step === 'questionnaire' && (
          <Questionnaire
            questions={questions}
            skills={skills}
            answers={answers}
            selfRatings={selfRatings}
            onAnswer={handleAnswer}
            onRating={handleRating}
            onCalculate={handleCalculate}
          />
        )}

        {step === 'result' && (
          <ResultSummary
            candidate={candidate}
            questions={questions}
            answers={answers}
            scores={scores}
            skills={skills}
            selfRatings={selfRatings}
            onReset={handleReset}
            onBack={() => setStep('questionnaire')}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>This is not a test. There are no wrong answers. The goal is career clarity.</p>
      </footer>
    </div>
  );
}
